import type { Page, Locator } from '@playwright/test';

export class ToolshopLoginPage {
  private readonly email_input: Locator;
  private readonly password_input: Locator;
  private readonly login_button: Locator;
  private readonly sign_in_link: Locator;
  private readonly authentication_error: Locator;
  private readonly email_error: Locator;
  private readonly password_error: Locator;
  private readonly customer_menu: Locator;
  private readonly registration_link: Locator;
  private readonly forgot_password_link: Locator;
  private readonly registration_heading: Locator;
  private readonly forgot_password_heading: Locator;

  constructor(private readonly page: Page) {
    this.email_input = page.locator('[data-test="email"]');
    this.password_input = page.locator('[data-test="password"]');
    this.login_button = page.locator('[data-test="login-submit"]');
    this.sign_in_link = page.locator('[data-test="nav-sign-in"]');
    this.authentication_error = page.locator('[data-test="login-error"]');
    this.email_error = page.locator('[data-test="email-error"]');
    this.password_error = page.locator('[data-test="password-error"]');
    this.customer_menu = page.locator('[data-test="nav-menu"]');
    this.registration_link = page.locator('[data-test="register-link"]');
    this.forgot_password_link = page.locator('[data-test="forgot-password-link"]');
    this.registration_heading = page.getByRole('heading', { name: 'Customer registration', exact: true });
    this.forgot_password_heading = page.getByRole('heading', { name: 'Forgot Password', exact: true });
  }

  async navigate(destination: 'home' | 'login') {
    const configuredUrl = process.env.BASE_URL;
    if (!configuredUrl) throw new Error('Set BASE_URL in .env');
    const base = new URL(configuredUrl);
    if (base.protocol !== 'https:' || base.origin !== 'https://practicesoftwaretesting.com') {
      throw new Error('REQ_002 requires the approved HTTPS Toolshop application in BASE_URL');
    }
    await this.page.goto(new URL(destination === 'home' ? '/' : '/auth/login', base.origin).href);
  }

  async followSignIn() {
    await this.sign_in_link.click();
  }

  async submitCredentials(email: string, password: string) {
    await this.email_input.fill(email);
    await this.password_input.fill(password);
    await this.login_button.click();
  }

  async enterPassword(password: string) {
    await this.password_input.fill(password);
  }

  async followLink(destination: 'registration' | 'forgot password') {
    await (destination === 'registration' ? this.registration_link : this.forgot_password_link).click();
  }

  getEmailInput(): Locator { return this.email_input; }
  getPasswordInput(): Locator { return this.password_input; }
  getLoginButton(): Locator { return this.login_button; }
  getAuthenticationError(): Locator { return this.authentication_error; }
  getEmailError(): Locator { return this.email_error; }
  getPasswordError(): Locator { return this.password_error; }
  getCustomerMenu(): Locator { return this.customer_menu; }
  getDestinationHeading(destination: 'registration' | 'forgot password'): Locator {
    return destination === 'registration' ? this.registration_heading : this.forgot_password_heading;
  }
}
