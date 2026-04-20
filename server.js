import { fileURLToPath } from "node:url";
import { createApp } from "./server/create-app.js";

const port = Number(process.env.PORT || 3001);
const app = createApp();

function isDirectExecution(metaUrl) {
    return process.argv[1] === fileURLToPath(metaUrl);
}

if (isDirectExecution(import.meta.url)) {
    app.listen(port, () => {
        const isDev = process.env.NODE_ENV !== "production";
        console.log(`[server] Listening on http://localhost:${port}`);
        console.log(`[server] Health: http://localhost:${port}/api/health`);
        if (isDev) {
            const smtpHost   = process.env.SMTP_HOST             || "(not set — email will fail)";
            const smtpUser   = process.env.SMTP_USER             || "(not set — email will fail)";
            const toEmail    = process.env.JOB_APPLICATION_TO_EMAIL || "(not set — email will fail)";
            const turnstile  = process.env.TURNSTILE_SECRET_KEY  ? "SET" : "(not set — captcha will fail)";
            console.log(`[server] SMTP_HOST:                  ${smtpHost}`);
            console.log(`[server] SMTP_USER:                  ${smtpUser}`);
            console.log(`[server] JOB_APPLICATION_TO_EMAIL:   ${toEmail}`);
            console.log(`[server] TURNSTILE_SECRET_KEY:       ${turnstile}`);
        }
    });
}

export { app, createApp };
