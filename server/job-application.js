import path from "node:path";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_REGEX = /^(\+|00)?[0-9][0-9\s()-]{7,16}[0-9]$/;
export const PDF_SIGNATURE = Buffer.from("%PDF");
export const GENERIC_SEND_ERROR = "Uw sollicitatie kon op dit moment niet worden verstuurd. Probeer het later opnieuw.";
const DATE_OF_BIRTH_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function normalizeLine(value, maxLength) {
    return String(value ?? "")
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, maxLength);
}

export function normalizeMultiline(value, maxLength) {
    return String(value ?? "")
        .replace(/\r\n/g, "\n")
        .trim()
        .slice(0, maxLength);
}

export function sanitizeAttachmentName(filename) {
    return path.basename(String(filename ?? "cv.pdf")).slice(0, 180) || "cv.pdf";
}

export function isAtLeast17(dateOfBirth) {
    if (!DATE_OF_BIRTH_REGEX.test(String(dateOfBirth ?? ""))) {
        return false;
    }

    const birthDate = new Date(`${dateOfBirth}T00:00:00`);
    if (Number.isNaN(birthDate.getTime())) {
        return false;
    }

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const hasHadBirthdayThisYear =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

    if (!hasHadBirthdayThisYear) {
        age -= 1;
    }

    return age >= 17;
}

export function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

export function validateJobApplicationSubmission({ body, file }) {
    const application = {
        name: normalizeLine(body?.name, 120),
        email: normalizeLine(body?.email, 160).toLowerCase(),
        phone: normalizeLine(body?.phone, 32),
        dateOfBirth: normalizeLine(body?.dateOfBirth, 10),
        location: normalizeLine(body?.location, 120),
        experience: normalizeMultiline(body?.experience, 2000),
        motivation: normalizeMultiline(body?.motivation, 2000),
        website: normalizeLine(body?.website, 64),
        turnstileToken: normalizeLine(body?.turnstileToken, 2048),
    };

    if (application.website.length > 0) {
        return { error: "Ongeldige inzending.", application: null };
    }
    if (application.name.length < 2) {
        return { error: "Vul uw volledige naam in.", application: null };
    }
    if (!EMAIL_REGEX.test(application.email)) {
        return { error: "Vul een geldig e-mailadres in.", application: null };
    }
    if (!PHONE_REGEX.test(application.phone)) {
        return { error: "Vul een geldig telefoonnummer in.", application: null };
    }
    if (!DATE_OF_BIRTH_REGEX.test(application.dateOfBirth)) {
        return { error: "Vul uw geboortedatum in.", application: null };
    }
    if (!isAtLeast17(application.dateOfBirth)) {
        return { error: "Helaas kunt u niet solliciteren, omdat deze functie alleen beschikbaar is voor kandidaten van 17 jaar en ouder.", application: null };
    }
    if (application.location.length < 2) {
        return { error: "Vul uw woonplaats in.", application: null };
    }
    if (application.experience.length < 20) {
        return { error: "Beschrijf uw ervaring uitgebreider.", application: null };
    }
    if (application.motivation.length > 0 && application.motivation.length < 20) {
        return { error: "Beschrijf uw motivatie uitgebreider of laat dit veld leeg.", application: null };
    }
    if (!application.turnstileToken) {
        return { error: "Bevestig dat u geen robot bent.", application: null };
    }
    if (!file) {
        return { error: "Upload uw CV als PDF (max. 5MB).", application: null };
    }
    if (file.mimetype !== "application/pdf" || !String(file.originalname ?? "").toLowerCase().endsWith(".pdf")) {
        return { error: "Upload uitsluitend een geldig PDF-bestand.", application: null };
    }
    if (!file.buffer?.subarray(0, 4).equals(PDF_SIGNATURE)) {
        return { error: "Het geuploade bestand is geen geldig PDF-bestand.", application: null };
    }

    return { error: null, application };
}

export function buildEmailHtml({ name, email, phone, dateOfBirth, location, experience, motivation }) {
    const n   = escapeHtml(name);
    const e   = escapeHtml(email);
    const ph  = escapeHtml(phone);
    const dob = escapeHtml(dateOfBirth);
    const loc = escapeHtml(location);
    const exp = escapeHtml(experience).replaceAll("\n", "<br>");
    const mot = motivation ? escapeHtml(motivation).replaceAll("\n", "<br>") : null;

    const row = (label, value) =>
        `<tr style="border-top:1px solid #f8fafc;">` +
        `<td style="padding:10px 0;color:#6b7280;font-weight:600;width:36%;vertical-align:top;font-size:14px;">${label}</td>` +
        `<td style="padding:10px 0;color:#111827;font-weight:500;font-size:14px;">${value}</td>` +
        `</tr>`;

    const section = (title) =>
        `<h2 style="margin:0 0 12px;font-size:11px;font-weight:700;color:#9ca3af;letter-spacing:0.12em;` +
        `text-transform:uppercase;border-bottom:1px solid #f1f5f9;padding-bottom:10px;">${title}</h2>`;

    const block = (content, empty = false) =>
        `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 20px;` +
        `font-size:14px;line-height:1.8;color:${empty ? "#9ca3af" : "#374151"};` +
        `font-style:${empty ? "italic" : "normal"};">${content}</div>`;

    return `<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
<div style="max-width:620px;margin:32px auto;padding:0 16px;">

  <div style="background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);border-radius:16px 16px 0 0;padding:32px 40px;">
    <div style="display:inline-block;background:#f97316;border-radius:10px;padding:8px 14px;margin-bottom:18px;">
      <span style="color:#fff;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">Verkeers Support B.V.</span>
    </div>
    <h1 style="margin:0;color:#fff;font-size:24px;font-weight:800;line-height:1.3;">Nieuwe sollicitatie ontvangen</h1>
    <p style="margin:8px 0 0;color:rgba(255,255,255,0.60);font-size:14px;">Via het online sollicitatieformulier</p>
  </div>

  <div style="background:#fff;padding:40px;border:1px solid #e2e8f0;border-top:none;">

    <div style="background:#fff7ed;border-left:4px solid #f97316;border-radius:0 8px 8px 0;padding:14px 18px;margin-bottom:32px;">
      <p style="margin:0;color:#9a3412;font-size:14px;font-weight:600;">Van: ${n} &lt;${e}&gt; &mdash; Beantwoord deze e-mail om direct te reageren.</p>
    </div>

    ${section("Gegevens sollicitant")}
    <table style="width:100%;border-collapse:collapse;margin-bottom:32px;">
      <tr><td style="padding:10px 0;color:#6b7280;font-weight:600;width:36%;vertical-align:top;font-size:14px;">Volledige naam</td><td style="padding:10px 0;color:#111827;font-weight:500;font-size:14px;">${n}</td></tr>
      ${row("E-mailadres", e)}
      ${row("Telefoonnummer", ph)}
      ${row("Geboortedatum", dob)}
      ${row("Woonplaats", loc)}
    </table>

    <div style="margin-bottom:28px;">
      ${section("Werkervaring")}
      ${block(exp)}
    </div>

    <div style="margin-bottom:32px;">
      ${section("Motivatie")}
      ${mot ? block(mot) : block("Niet ingevuld.", true)}
    </div>

    <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:14px 18px;">
      <p style="margin:0;font-size:14px;color:#166534;font-weight:600;">&#128206; Het CV is bijgevoegd als PDF-bestand.</p>
    </div>
  </div>

  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 16px 16px;padding:20px 40px;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.6;">Automatisch gegenereerd via het sollicitatieformulier &middot; Beantwoord deze e-mail om direct contact op te nemen.</p>
  </div>

</div>
</body>
</html>`;
}

export function buildEmailText({ name, email, phone, dateOfBirth, location, experience, motivation }) {
    const sep = "─".repeat(48);
    return [
        "NIEUWE SOLLICITATIE — Verkeers Support B.V.",
        sep,
        "",
        "GEGEVENS SOLLICITANT",
        `Naam:          ${name}`,
        `E-mail:        ${email}`,
        `Telefoon:      ${phone}`,
        `Geboortedatum: ${dateOfBirth}`,
        `Woonplaats:    ${location}`,
        "",
        "WERKERVARING",
        "─".repeat(32),
        experience,
        "",
        "MOTIVATIE",
        "─".repeat(32),
        motivation || "Niet ingevuld.",
        "",
        sep,
        "Het CV is bijgevoegd als PDF-bestand.",
        "Beantwoord deze e-mail om direct te reageren.",
    ].join("\n");
}
