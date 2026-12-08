class LoginPage {
  constructor(page) {
    this.page = page;

    this.email = page.locator("#email");
    this.username = page.locator("username");
    this.loginButton = page.locator("#login");
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.email.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
