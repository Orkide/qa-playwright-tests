class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = '#user-name';
    this.passwordInput = '#password';
    this.loginButton = '#login-button';
    this.errorMessage = '[data-test="error"]';
    this.hamburgerButton = '#react-burger-menu-btn';
    this.logoutButton = "#logout_sidebar_link";
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

   getErrorMessage() {
    return this.page.locator(this.errorMessage);
  }

  async logout() {
        await this.page.click(this.hamburgerButton);
        await this.page.click(this.logoutButton);
  }
}

module.exports = LoginPage;