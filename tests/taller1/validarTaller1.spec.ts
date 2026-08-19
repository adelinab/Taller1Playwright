import test, { expect } from "@playwright/test";

test.describe("Escenarios de autenticación", () => {
  test("Autenticación correcta", async ({ page }) => {
    await expect(page).toHaveTitle(
      /Automation Testing Practice Website for QA and Developers/,
    );

    await page.getByRole("link", { name: "Try it out" }).nth(1).click();

    await expect(page).toHaveTitle(
      /Test Login Page for Automation Testing Practice/,
    );

    await page.fill("#username", "practice");
    await page.fill("#password", "SuperSecretPassword!");
    await page.click('button[type="submit"]');

    await expect(page).toHaveTitle(
      /Secure Page page for Automation Testing Practice/,
    );
  });

  test("Autenticación incorrecta", async ({ page }) => {
    await expect(page).toHaveTitle(
      /Automation Testing Practice Website for QA and Developers/,
    );

    await page.getByRole("link", { name: "Try it out" }).nth(1).click();

    await expect(page).toHaveTitle(
      /Test Login Page for Automation Testing Practice/,
    );

    await page.fill("#username", "practice");
    await page.fill("#password", "SuperSecret!");
    await page.click('button[type="submit"]');

    await expect(page).toHaveTitle(
      /Test Login Page for Automation Testing Practice/,
    );
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/");
  });

  test.afterEach(async () => {
    console.log("Finalizando prueba");
  });
});
