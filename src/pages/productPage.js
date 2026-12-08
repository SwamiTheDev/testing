class ProductCard {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('[data-testid="product-name"]');
    this.productPrice = page.locator('[data-testid="product-price"]');
    this.productStock = page.locator('[data-testid="product-stock"]');
    this.addToCart = page.locator('[data-testid="add-to-cart"]');
  }

  async getProductName() {
    return this.productName.innerText();
  }
  async getProductPrice() {
    return this.productPrice.innerText();
  }
  async getProductStock() {
    return this.productStock.innerText();
  }
  async getAddToCart() {
    return this.addToCart.click();
  }
}

module.exports = { ProductCard };
