import { test as base, expect } from "@playwright/test";

const test = base.extend({
  userNameInput: async ({ page }, use) => {
    await page.goto("url");

    const username = page.locator("#username");
    await use(username);
  },
});

module.exports = { test, expect };
