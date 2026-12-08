import { test, expect } from "@playwright/test";

const url = "https://www.saucedemo.com";

// Desctibe the testingtitle

test.describe("Login Page", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(url);
  });

  // test the fileds are shown in this page
  test("Tc001: Check if all fields are visible on page load", async ({
    page,
  }) => {
    // const title = page.locator("heading", { name: "Swag Labs" });
    const title = page.locator(".login_logo", { hasText: "Swag Labs" });
    const allFields = page.getByPlaceholder("Username", "Password");
    const loginButton = page.locator("[data-test='login-button']");
    await expect(title).toBeVisible();
    await expect(allFields).toBeVisible();
    await expect(loginButton).toBeVisible();
  });

  // Tc002 : Valid Login

  test("Tc002: Valid Login", async ({ page }) => {
    await page
      .locator("#user-name")
      .pressSequentially("standard_user", { delay: 500 });
    await page
      .locator("#password")
      .pressSequentially("secret_sauce", { delay: 500 });
    await page.locator("[data-test='login-button']").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.pause();
    await page.screenshot({ path: "screenshots/valid_login.png" });
    await page.close();
  });

  // Tc003: Invalid Login

  test("Tc003: Invalid Login", async ({ page }) => {
    await page
      .locator("#user-name")
      .pressSequentially("invalid_user", { delay: 500 });
    await page
      .locator("#password")
      .pressSequentially("invalid_password", { delay: 500 });
    await page.locator("[data-test='login-button']").click();
    const errorMessage = page.locator("[data-test='error']");
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText(
      "Epic sadface: Username and password do not match any user in this service",
    );
    await page.screenshot({ path: "screenshots/invalid_login.png" });
  });

  // TC004 - Empty username
  test("Tc004 - apply the empty username", async ({ page }) => {
    await page.locator("#username");
    await page
      .locator("#password")
      .pressSequentially("secret_sauce", { delay: 500 });
    await page.locator("[data-test='login-button']").click();
  });

  // TC005 - Empty password
  test("Tc005 - apply the empty password", async ({ page }) => {
    await page
      .locator("#user-name")
      .pressSequentially("secret_sauce", { delay: 500 });
    await page.locator("#password");

    await page.locator("[data-test='login-button']").click();
  });

  //   // TC006 - Both filed empty
  test("Tc006 - both fields empty", async ({ page }) => {
    await page.locator('[data-test="user-name"]');

    await page.locator("#password");
    await page.locator("[data-test='login-button']").click();
  });
});
