import { test, expect } from "playwright/test";

const URL = "https://demoqa.com";
test.describe("Login Page", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  //   pageLoad
  test("tc0001 : Textbox form", async ({ page }) => {
    await page.goto(`${URL}/text-box`);

    await page.fill("#userName", "swaminathan");
    await page.fill("#userEmail", "swami@test.com");
    await page.fill("#currentAddress", "123,sample st, smaple.");
    await page.fill("#permanentAddress", "123,sample st, smaple.");
    await page.click("#submit");

    const output = page.locator("#output");
    await expect(output).toContainText("swami@test.com");
  });
});
