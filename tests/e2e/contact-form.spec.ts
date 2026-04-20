import { expect, test } from "@playwright/test";

test("contact form can be submitted successfully", async ({ page }) => {
    await page.route("https://challenges.cloudflare.com/**", async (route) => {
        if (route.request().resourceType() === "script") {
            await route.fulfill({
                status: 200,
                contentType: "application/javascript",
                body: "",
            });
            return;
        }

        await route.abort();
    });

    await page.route("https://api.web3forms.com/submit", async (route) => {
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify({ success: true }),
        });
    });

    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();

    await page.getByLabel("Naam").fill("Abdul Example");
    await page.getByText("Bedrijf", { exact: true }).click();
    await page.getByLabel("Bedrijfsnaam").fill("Verkeers Support B.V.");
    await page.getByLabel("E-mailadres").fill("abdul@example.com");
    await page.getByLabel("Telefoonnummer").fill("+31 6 12345678");
    await page.getByLabel("Bericht").fill("Graag ontvang ik meer informatie over verkeersregelaars voor een project in Amsterdam.");

    await page.getByRole("button", { name: "Aanvraag Versturen" }).click();

    await expect(page.getByText("Uw aanvraag is succesvol verstuurd. Wij nemen zo snel mogelijk contact met u op.")).toBeVisible();
});
