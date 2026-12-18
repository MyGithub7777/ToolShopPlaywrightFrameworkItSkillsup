import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly username_input: Locator;
  private readonly password_input: Locator;
  private readonly login_button: Locator;
  private readonly authenticated_page_marker: Locator;
  private readonly error_message: Locator;

  constructor(private readonly page: Page) {
    this.username_input = page.locator('[data-test="username"]');
    this.password_input = page.locator('[data-test="password"]');
    this.login_button = page.locator('[data-test="login-button"]');
    this.authenticated_page_marker = page.locator('[data-test="inventory-container"]');
    this.error_message = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto(process.env.BASE_URL!);
  }

  async enterUsernameInInput(username: string) {
    await this.username_input.fill(username);
  }

  async enterPasswordInInput(password: string) {
    await this.password_input.fill(password);
  }

  async clickOnLogin() {
    await this.login_button.click();
  }

  getAuthenticatedPageMarker(): Locator {
    return this.authenticated_page_marker;
  }

  getErrorMessage(): Locator {
    return this.error_message;
  }
}
