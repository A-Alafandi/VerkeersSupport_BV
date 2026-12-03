import { once } from "node:events";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import nodemailer from "nodemailer";
import { createApp } from "../../server/create-app.js";

function createTestMailer(sendMail = vi.fn().mockResolvedValue(undefined)) {
    return Object.assign(nodemailer.createTransport({ pool: true }), {
        sendMail,
        verify: vi.fn(),
    });
}

const pdf = new Blob(["%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"], {
    type: "application/pdf",
});

async function submitApplication(
    app: ReturnType<typeof createApp>,
    { dateOfBirth = "2000-01-15", cv = pdf, filename = "candidate.pdf" } = {},
) {
    const body = new FormData();
    for (const [name, value] of Object.entries({
        name: "Abdul Example",
        email: "abdul@example.com",
        phone: "+31 6 12345678",
        dateOfBirth,
        location: "Amsterdam",
        experience: "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.",
        motivation: "",
        website: "",
        turnstileToken: "token-123",
    })) {
        body.set(name, value);
    }
    body.set("cv", cv, filename);

    const server = app.listen(0, "127.0.0.1");
    try {
        await once(server, "listening");
        const address = server.address();
        if (!address || typeof address === "string") {
            throw new Error("The test server has no TCP address.");
        }
        const response = await fetch(`http://127.0.0.1:${address.port}/api/job-application`, {
            method: "POST",
            body,
        });
        return { status: response.status, body: await response.json() };
    } finally {
        await new Promise<void>((resolve, reject) => {
            server.close((error?: Error) => error ? reject(error) : resolve());
        });
    }
}

describe("/api/job-application", () => {
    const originalEnv = { ...process.env };

    beforeEach(() => {
        process.env = {
            ...originalEnv,
            JOB_APPLICATION_TO_EMAIL: "jobs@verkeersupport.nl",
            JOB_APPLICATION_FROM_EMAIL: "noreply@verkeersupport.nl",
            JOB_APPLICATION_FROM_NAME: "Verkeers Support B.V.",
            TURNSTILE_SECRET_KEY: "turnstile-secret",
        };
    });

    afterEach(() => {
        process.env = { ...originalEnv };
        vi.restoreAllMocks();
    });

    it("accepts a valid application and sends the email", async () => {
        const sendMail = vi.fn().mockResolvedValue(undefined);
        const fetchImpl = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ success: true }),
        });

        const app = createApp({
            serveStatic: false,
            fetchImpl,
            mailerFactory: () => createTestMailer(sendMail),
        });
        const response = await submitApplication(app);

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            success: true,
            message: "Sollicitatie succesvol verstuurd.",
        });
        expect(fetchImpl).toHaveBeenCalledOnce();
        expect(sendMail).toHaveBeenCalledOnce();
        expect(sendMail.mock.calls[0][0]).toMatchObject({
            to: "jobs@verkeersupport.nl",
            replyTo: "abdul@example.com",
        });
    });

    it("rejects an application with a failed captcha", async () => {
        const fetchImpl = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ success: false }),
        });
        const app = createApp({
            serveStatic: false,
            fetchImpl,
            mailerFactory: createTestMailer,
        });
        const response = await submitApplication(app);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Captcha-verificatie mislukt. Probeer het opnieuw.");
    });

    it("rejects a non-pdf upload", async () => {
        const app = createApp({
            serveStatic: false,
            fetchImpl: vi.fn(),
            mailerFactory: createTestMailer,
        });
        const response = await submitApplication(app, {
            cv: new Blob(["plain text"], { type: "text/plain" }),
            filename: "candidate.txt",
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Upload uitsluitend een geldig PDF-bestand.");
    });

    it("rejects applicants younger than 17", async () => {
        const app = createApp({
            serveStatic: false,
            fetchImpl: vi.fn(),
            mailerFactory: createTestMailer,
        });
        const recentBirthDate = new Date();
        recentBirthDate.setFullYear(recentBirthDate.getFullYear() - 13);
        const response = await submitApplication(app, {
            dateOfBirth: recentBirthDate.toISOString().slice(0, 10),
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Helaas kunt u niet solliciteren, omdat deze functie alleen beschikbaar is voor kandidaten van 17 jaar en ouder.");
    });
});
