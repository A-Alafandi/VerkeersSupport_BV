import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../../server/create-app.js";

function createPdfBuffer() {
    return Buffer.from("%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF");
}

describe("/api/job-application", () => {
    const originalEnv = { ...process.env };

    beforeEach(() => {
        process.env = {
            ...originalEnv,
            JOB_APPLICATION_TO_EMAIL: "jobs@verkeersupport.nl",
            JOB_APPLICATION_FROM_EMAIL: "noreply@verkeersupport.nl",
            JOB_APPLICATION_FROM_NAME: "Verkeers Support B.V.",
            SMTP_HOST: "smtp.example.com",
            SMTP_PORT: "465",
            SMTP_USER: "smtp-user",
            SMTP_PASS: "smtp-pass",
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
            mailerFactory: async () => ({ sendMail }),
        });

        const response = await request(app)
            .post("/api/job-application")
            .field("name", "Abdul Example")
            .field("email", "abdul@example.com")
            .field("phone", "+31 6 12345678")
            .field("dateOfBirth", "2000-01-15")
            .field("location", "Amsterdam")
            .field("experience", "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.")
            .field("motivation", "Ik werk graag gestructureerd en blijf rustig in drukke verkeerssituaties.")
            .field("website", "")
            .field("turnstileToken", "token-123")
            .attach("cv", createPdfBuffer(), {
                filename: "candidate.pdf",
                contentType: "application/pdf",
            });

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
            mailerFactory: async () => ({ sendMail: vi.fn() }),
        });

        const response = await request(app)
            .post("/api/job-application")
            .field("name", "Abdul Example")
            .field("email", "abdul@example.com")
            .field("phone", "+31 6 12345678")
            .field("dateOfBirth", "2000-01-15")
            .field("location", "Amsterdam")
            .field("experience", "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.")
            .field("motivation", "")
            .field("website", "")
            .field("turnstileToken", "token-123")
            .attach("cv", createPdfBuffer(), {
                filename: "candidate.pdf",
                contentType: "application/pdf",
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Captcha-verificatie mislukt. Probeer het opnieuw.");
    });

    it("rejects a non-pdf upload", async () => {
        const app = createApp({
            serveStatic: false,
            fetchImpl: vi.fn(),
            mailerFactory: async () => ({ sendMail: vi.fn() }),
        });

        const response = await request(app)
            .post("/api/job-application")
            .field("name", "Abdul Example")
            .field("email", "abdul@example.com")
            .field("phone", "+31 6 12345678")
            .field("dateOfBirth", "2000-01-15")
            .field("location", "Amsterdam")
            .field("experience", "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.")
            .field("motivation", "")
            .field("website", "")
            .field("turnstileToken", "token-123")
            .attach("cv", Buffer.from("plain text"), {
                filename: "candidate.txt",
                contentType: "text/plain",
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Upload uitsluitend een geldig PDF-bestand.");
    });

    it("rejects applicants younger than 17", async () => {
        const app = createApp({
            serveStatic: false,
            fetchImpl: vi.fn(),
            mailerFactory: async () => ({ sendMail: vi.fn() }),
        });

        const response = await request(app)
            .post("/api/job-application")
            .field("name", "Abdul Example")
            .field("email", "abdul@example.com")
            .field("phone", "+31 6 12345678")
            .field("dateOfBirth", "2012-01-01")
            .field("location", "Amsterdam")
            .field("experience", "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.")
            .field("motivation", "")
            .field("website", "")
            .field("turnstileToken", "token-123")
            .attach("cv", createPdfBuffer(), {
                filename: "candidate.pdf",
                contentType: "application/pdf",
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Helaas kunt u niet solliciteren, omdat deze functie alleen beschikbaar is voor kandidaten van 17 jaar en ouder.");
    });
});
