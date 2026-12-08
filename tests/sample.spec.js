import { test, expect } from "@playwright/test";
import { ProductCard } from "../src/pages/productPage";

// test("Xpath example", async ({ page }) => {
//   await page.goto("https://www.saucedemo.com/");
//   const xPath = page.locator("//input[@id='user-name']");
//   await expect(xPath).toBeVisible();
// });

// chaining element

// test("Chaining elemtn testing", async ({ page }) => {
//   await page.goto("http://localhost:3000/");
//   const loginForm = page.locator(".login-form");
//   await loginForm
//     .locator("//input[@id='user-name']")
//     .pressSequentially("swaminathan", { delay: 700 });
//   await expect(loginForm).toBeVisible();
//   console.log(loginForm);
// });

// checkingth count

// test("Checking the count of this element", async ({ page }) => {
//   await page.goto("http://localhost:3000");
//   const buttonCount = page.locator("button");
//   await buttonCount.count(3);
// });

// geting the first button
// test("Geting the first", async ({ page }) => {
//   await page.goto("http://localhost:3000");
//   const firstButton = page.locator("button").first();
//   await expect(firstButton).toHaveText("4");
// });

// test dropdown

// test("DropDown Testing", async ({ page }) => {
//   await page.goto("http://localhost:3000");

//   await page.locator("#country").selectOption("india");
//   await expect(page.locator("#country")).toHaveValue("india");
// });

// checkbx testing

// test("Checkbox testing", async ({ page }) => {
//   await page.goto("http://localhost:3000");

//   await page.locator("#remember").check();
//   await expect(page.locator("#remember")).toBeChecked();
//   await page.locator("#remember").uncheck();
//   await expect(page.locator("#remember")).not.toBeChecked();
// });

// test("dialog box", async ({ page }) => {
//   page.goto("http://localhost:3000");

//   page.on("dialog", async (dialog) => {
//     console.log(dialog.message());
//     await dialog.accept();
//   });

//   await page.getByRole("button", { name: "Login" }).click();
// });

// test("Check the email value",async({page})=>{
//   await page.locator('#email').fill("swamithedev@gmail.com");
//   await expect(page.locator('#email',)).toHaveValue("swamithedev@gmail.com")
// })

//autowatign

// test("Auto waiting", async ({ page }) => {
//   await page.goto("http://localhost:3000");
//   await page.getByRole("button", { name: "click" }).click();
// });

// get product componet using pom
// test("test on product component", async ({ page }) => {
//   await page.goto("http://localhost:3000");
//   const Product = new ProductPage(page);

//   const name = await Product.getProductName();
//   const price = await Product.getProductPrice();
//   const stock = await Product.getProductStock();

//   console.log(name, price, stock);

//   await expect(Product.productName).toHaveText("iPhone 16");

//   await expect(Product.productPrice).toHaveText("₹79999");

//   await expect(Product.productStock).toHaveText("In Stock");
// });

// test("Test on Product Component", async ({ page }) => {
//   await page.goto("http://localhost:3000");

//   const product = new ProductPage(page);

//   const name = await product.getProductName();
//   const price = await product.getProductPrice();
//   const stock = await product.getProductStock();

//   console.log(name, price, stock);

//   await expect(product.productName).toHaveText("iPhone 16");

//   await expect(product.productPrice).toHaveText("₹79999");

//   await expect(product.productStock).toHaveText("In Stock");
// });

// Testng the product cart using pom

test("Testing on Productcard", async ({ page }) => {
  await page.goto("http://localhost:3000");

  const product = new ProductCard(page);

  const productName = await product.getProductName();
  const productPrice = await product.getProductPrice();
  const productStock = await product.getProductStock();

  await expect(productName).toContain("iPhone 16");
  await expect(productPrice).toBe("₹79999");
  await expect(productStock).toContain("In Stock");

  await product.getAddToCart();
});
