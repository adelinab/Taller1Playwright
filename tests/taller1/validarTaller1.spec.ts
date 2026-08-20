import test, { expect } from "@playwright/test";

test.describe("Escenarios de autenticación", () => {
  test("Autenticación correcta", async ({ page }) => {
    await page.fill("#username", "practice");
    await page.fill("#password", "SuperSecretPassword!");
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/.*secure/);
    await expect(page.locator("#flash")).toContainText(
      "You logged into a secure area!",
    );
  });

  test("Autenticación incorrecta", async ({ page }) => {
    await page.fill("#username", "practice");
    await page.fill("#password", "SuperSecret!");
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator("#flash")).toContainText(
      "Your password is invalid!",
    );
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/");

    const loginCard = page.locator(".card", { hasText: "Test Login Page" });

    const linkElement = loginCard.getByRole("link", { name: "Try it out" });
    const targetUrl = await linkElement.getAttribute("href");

    if (targetUrl) {
      await page.goto(`https://practice.expandtesting.com${targetUrl}`);
    } else {
      await page.goto("https://expandtesting.com");
    }

    // Validar llegada exitosa a la vista de autenticación
    await expect(page).toHaveURL(/.*login/);
  });

  test.afterEach(async () => {
    console.log("Finalizando prueba");
  });
});
