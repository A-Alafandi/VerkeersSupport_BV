import compression from "compression";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import multer from "multer";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    buildEmailHtml,
    buildEmailText,
    GENERIC_SEND_ERROR,
    sanitizeAttachmentName,
    validateJobApplicationSubmission,
} from "./job-application.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");
const defaultDistPath = path.join(projectRoot, "dist");
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function buildContentSecurityPolicy(isProduction) {
    const directives = {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        connectSrc: ["'self'", "https://api.web3forms.com", "https://challenges.cloudflare.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        formAction: ["'self'"],
        frameAncestors: ["'self'"],
        frameSrc: ["'self'", "https://challenges.cloudflare.com"],
        imgSrc: ["'self'", "data:", "https:"],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'", "https://challenges.cloudflare.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    };

    if (isProduction) {
        directives.upgradeInsecureRequests = [];
    }

    return directives;
}

function createUploadMiddleware() {
    return multer({
        storage: multer.memoryStorage(),
        limits: {
            fileSize: 5 * 1024 * 1024,
            files: 1,
            fields: 12,
            fieldSize: 16 * 1024,
        },
    });
}

// FIX: added pool, maxConnections, and timeouts for Hostinger shared hosting
function createMailerFromEnv() {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    console.log("[SMTP] Config →", {
        host: host ?? "(not set)",
        port,
        user: user ?? "(not set)",
        passLength: pass ? pass.length : 0,
        passSet: Boolean(pass),
        secure: port === 465,
    });

    if (!host || !user || !pass) {
        throw new Error("SMTP configuration missing");
    }

    return nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
        pool: true,           // reuse SMTP connections instead of re-authenticating each time
        maxConnections: 1,    // Hostinger shared hosting: keep to 1 concurrent connection
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
    });
}

async function verifyTurnstileToken({ token, ip, fetchImpl }) {
    const secret = process.env.TURNSTILE_SECRET_KEY;

    if (!secret) {
        throw new Error("Turnstile configuration missing");
    }

    const payload = new URLSearchParams({
        secret,
        response: token,
    });

    if (ip) {
        payload.append("remoteip", ip);
    }

    const response = await fetchImpl(TURNSTILE_VERIFY_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
    });

    if (!response.ok) {
        return false;
    }

    const result = await response.json();
    return Boolean(result?.success);
}

export function createApp({
                              distPath = defaultDistPath,
                              fetchImpl = fetch,
                              mailerFactory = createMailerFromEnv,
                              serveStatic = true,
                          } = {}) {
    const app = express();
    const isProduction = process.env.NODE_ENV === "production";
    const upload = createUploadMiddleware();

    // FIX: transporter created ONCE here at startup, not inside the request handler.
    // Previously it was created on every request, causing Hostinger to reject
    // the second SMTP auth attempt with: 535 5.7.8 authentication failed.
    const transporter = mailerFactory();
    if (typeof transporter.verify === "function") {
        transporter.verify((error) => {
            if (error) {
                console.error("[SMTP] Connection test FAILED:", error.message);
            } else {
                console.log("[SMTP] Connection test OK — ready to send.");
            }
        });
    }

    app.disable("x-powered-by");
    app.set("trust proxy", 1);

    app.use(compression());
    app.use(express.json({ limit: "100kb" }));
    app.use(express.urlencoded({ extended: false, limit: "100kb" }));
    app.use(
        helmet({
            crossOriginEmbedderPolicy: false,
            contentSecurityPolicy: {
                useDefaults: true,
                directives: buildContentSecurityPolicy(isProduction),
            },
            hsts: isProduction
                ? {
                    maxAge: 31536000,
                    includeSubDomains: true,
                    preload: true,
                }
                : false,
            referrerPolicy: {
                policy: "strict-origin-when-cross-origin",
            },
        }),
    );

    app.use((_req, res, next) => {
        res.setHeader("Permissions-Policy", "camera=(), geolocation=(), microphone=()");
        next();
    });

    const jobApplicationLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        message: {
            success: false,
            message: "Te veel sollicitaties vanaf dit netwerk. Probeer het over 15 minuten opnieuw.",
        },
    });

    app.get("/api/health", (_req, res) => {
        res.json({ ok: true });
    });

    const isDev = process.env.NODE_ENV !== "production";

    app.post("/api/job-application", jobApplicationLimiter, upload.single("cv"), async (req, res) => {
        try {
            const { error, application } = validateJobApplicationSubmission({ body: req.body, file: req.file });
            if (error || !application) {
                if (isDev) console.warn("[job-application] Validation rejected:", error);
                return res.status(400).json({ success: false, message: error });
            }

            const turnstilePassed = await verifyTurnstileToken({
                token: application.turnstileToken,
                ip: req.ip,
                fetchImpl,
            });
            if (!turnstilePassed) {
                if (isDev) console.warn("[job-application] Turnstile failed for token:", application.turnstileToken.slice(0, 12) + "…");
                return res.status(400).json({ success: false, message: "Captcha-verificatie mislukt. Probeer het opnieuw." });
            }

            const toEmail = process.env.JOB_APPLICATION_TO_EMAIL;
            const fromEmail = process.env.JOB_APPLICATION_FROM_EMAIL || process.env.SMTP_USER;
            const fromName = process.env.JOB_APPLICATION_FROM_NAME || "Verkeers Support B.V.";

            if (!toEmail || !fromEmail) {
                console.error("Missing job application email configuration.");
                return res.status(503).json({
                    success: false,
                    message: GENERIC_SEND_ERROR,
                });
            }

            await transporter.sendMail({
                from: `"${fromName}" <${fromEmail}>`,
                to: toEmail,
                replyTo: application.email,
                subject: `Sollicitatie: ${application.name} (${application.location})`,
                text: buildEmailText(application),
                html: buildEmailHtml(application),
                attachments: [
                    {
                        filename: sanitizeAttachmentName(req.file.originalname),
                        content: req.file.buffer,
                        contentType: "application/pdf",
                    },
                ],
            });

            return res.json({ success: true, message: "Sollicitatie succesvol verstuurd." });
        } catch (error) {
            console.error("Job application submission failed.", error);
            return res.status(500).json({ success: false, message: GENERIC_SEND_ERROR });
        }
    });

    app.use("/api", (_req, res) => {
        res.status(404).json({ success: false, message: "API-endpoint niet gevonden." });
    });

    if (serveStatic) {
        app.use(
            express.static(distPath, {
                etag: true,
                index: false,
                maxAge: "1h",
                setHeaders(res, filePath) {
                    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
                        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
                        return;
                    }

                    if (filePath.endsWith("robots.txt") || filePath.endsWith("sitemap.xml")) {
                        res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
                        return;
                    }

                    res.setHeader("Cache-Control", "public, max-age=3600");
                },
            }),
        );

        app.get(/.*/, (_req, res) => {
            res.setHeader("Cache-Control", "no-cache");
            res.sendFile(path.join(distPath, "index.html"));
        });
    }

    app.use((error, _req, res, next) => {
        if (res.headersSent) {
            next(error);
            return;
        }

        if (error instanceof multer.MulterError) {
            if (error.code === "LIMIT_FILE_SIZE") {
                res.status(400).json({ success: false, message: "Uw CV mag maximaal 5MB groot zijn." });
                return;
            }

            res.status(400).json({ success: false, message: "Het uploaden van uw CV is mislukt." });
            return;
        }

        console.error("Unhandled server error.", error);
        res.status(500).json({ success: false, message: GENERIC_SEND_ERROR });
    });

    return app;
}

export { buildContentSecurityPolicy, createMailerFromEnv, defaultDistPath };