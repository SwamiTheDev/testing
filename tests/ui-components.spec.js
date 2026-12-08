import test, { expect } from "playwright/test";

// test("ui Testing", async ({ page }) => {
//   await page.goto("http://localhost:3000");

//   const heading = await page.locator('[data-testid="heading"]').boundingBox();
//   const description = await page
//     .locator('[data-testid="description"]')
//     .boundingBox();

//   expect(heading.y + heading.height).toBeLessThanOrEqual(description.y);
// });

// const devices = [
//   { name: "mobile", width: 1920, height: 1080 },
//   { name: "tab", width: 768, height: 1024 },
//   { name: "laptop", width: 375, height: 812 },
// ];

// for (const device of devices) {
//   test(`${device.name} Ui Testing`, async ({ page }) => {
//     await page.setViewportSize({
//       width: device.width,
//       height: device.height,
//     });

//     await page.goto("http://localhost:3000");

//     await expect(page.locator('[data-testid="heading"]')).toBeVisible();
//   });
// }

test("Login Testing", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.locator("#user-name").fill("standard_user");

  await page.locator("#password").fill("secret_sauce");

  await page.locator("#login-button").click();

  await expect(page).toHaveURL(/inventory/);
});
