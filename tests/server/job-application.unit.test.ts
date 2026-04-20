import { describe, expect, it } from "vitest";
import { validateJobApplicationSubmission } from "../../server/job-application.js";

function createPdfFile(overrides = {}) {
    return {
        originalname: "cv.pdf",
        mimetype: "application/pdf",
        buffer: Buffer.from("%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"),
        ...overrides,
    };
}

function createBody(overrides = {}) {
    return {
        name: "Abdul Example",
        email: "abdul@example.com",
        phone: "+31 6 12345678",
        dateOfBirth: "2000-01-15",
        location: "Amsterdam",
        experience: "Meer dan drie jaar ervaring in verkeersregeling op projecten en evenementen.",
        motivation: "Ik werk graag gestructureerd en blijf rustig in drukke verkeerssituaties.",
        website: "",
        turnstileToken: "token-123",
        ...overrides,
    };
}

describe("validateJobApplicationSubmission", () => {
    it("accepts a valid job application payload", () => {
        const result = validateJobApplicationSubmission({
            body: createBody(),
            file: createPdfFile(),
        });

        expect(result.error).toBeNull();
        expect(result.application).toMatchObject({
            email: "abdul@example.com",
            location: "Amsterdam",
            dateOfBirth: "2000-01-15",
        });
    });

    it("rejects an invalid email address", () => {
        const result = validateJobApplicationSubmission({
            body: createBody({ email: "not-an-email" }),
            file: createPdfFile(),
        });

        expect(result.error).toBe("Vul een geldig e-mailadres in.");
        expect(result.application).toBeNull();
    });

    it("rejects a file that is not a real PDF", () => {
        const result = validateJobApplicationSubmission({
            body: createBody(),
            file: createPdfFile({
                buffer: Buffer.from("not-a-pdf"),
            }),
        });

        expect(result.error).toBe("Het geuploade bestand is geen geldig PDF-bestand.");
        expect(result.application).toBeNull();
    });

    it("rejects applicants younger than 17", () => {
        const result = validateJobApplicationSubmission({
            body: createBody({ dateOfBirth: "2012-01-01" }),
            file: createPdfFile(),
        });

        expect(result.error).toBe("Helaas kunt u niet solliciteren, omdat deze functie alleen beschikbaar is voor kandidaten van 17 jaar en ouder.");
        expect(result.application).toBeNull();
    });
});
