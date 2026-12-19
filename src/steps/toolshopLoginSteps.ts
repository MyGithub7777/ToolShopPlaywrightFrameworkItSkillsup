import { expect } from '@playwright/test';
import { Given, When, Then } from '../config/fixtures';

function requiredVariable(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name} in ignored .env`);
  return value;
}

function destination(value: string): 'registration' | 'forgot password' {
  if (value !== 'registration' && value !== 'forgot password') {
    throw new Error('Unsupported Toolshop destination');
  }
  return value;
}

Given('the customer is on the Toolshop home page', async ({ toolshopLoginPage }) => {
  await toolshopLoginPage.navigate('home');
});

Given('the customer is on the Toolshop login page', async ({ toolshopLoginPage }) => {
  await toolshopLoginPage.navigate('login');
});

When('the customer follows Toolshop Sign in', async ({ toolshopLoginPage }) => {
  await toolshopLoginPage.followSignIn();
});

Then('the Toolshop login controls are displayed', async ({ toolshopLoginPage, page }) => {
  await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
  await expect(toolshopLoginPage.getEmailInput()).toBeVisible();
  await expect(toolshopLoginPage.getPasswordInput()).toBeVisible();
  await expect(toolshopLoginPage.getLoginButton()).toBeVisible();
});

When('the customer submits the Toolshop login case {string}', async ({ toolshopLoginPage }, loginCase: string) => {
  let email = '';
  let password = '';
  switch (loginCase) {
    case 'valid':
      email = requiredVariable('TOOLSHOP_LOGIN_EMAIL');
      password = requiredVariable('TOOLSHOP_LOGIN_PASSWORD');
      break;
    case 'incorrect password':
      email = requiredVariable('TOOLSHOP_LOGIN_EMAIL');
      password = requiredVariable('TOOLSHOP_INVALID_PASSWORD');
      break;
    case 'unregistered email':
      email = 'unregistered@example.com';
      password = requiredVariable('TOOLSHOP_LOGIN_PASSWORD');
      break;
    case 'empty email':
      password = requiredVariable('TOOLSHOP_LOGIN_PASSWORD');
      break;
    case 'empty password':
      email = requiredVariable('TOOLSHOP_LOGIN_EMAIL');
      break;
    case 'both empty':
      break;
    case 'invalid email':
      email = 'invalid-email';
      password = requiredVariable('TOOLSHOP_LOGIN_PASSWORD');
      break;
    default:
      throw new Error('Unsupported Toolshop login data case');
  }
  await toolshopLoginPage.submitCredentials(email, password);
});

Then('the customer reaches Toolshop My Account with their navigation name', async ({ toolshopLoginPage, page }) => {
  const name = requiredVariable('TOOLSHOP_CUSTOMER_NAME');
  await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
  await expect(toolshopLoginPage.getCustomerMenu()).toBeVisible();
  await expect(toolshopLoginPage.getCustomerMenu()).toHaveText(name);
});

Then('a Toolshop authentication error is displayed', async ({ toolshopLoginPage }) => {
  await expect(toolshopLoginPage.getAuthenticationError()).toBeVisible();
  await expect(toolshopLoginPage.getAuthenticationError()).toContainText(/invalid.*(email|password)|authentication.*(fail|error)/i);
});

Then('the customer remains on the Toolshop login page', async ({ page }) => {
  await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
});

Then('the Toolshop email required validation is displayed', async ({ toolshopLoginPage }) => {
  await expect(toolshopLoginPage.getEmailError()).toBeVisible();
  await expect(toolshopLoginPage.getEmailError()).toContainText(/email.*required/i);
});

Then('the Toolshop password required validation is displayed', async ({ toolshopLoginPage }) => {
  await expect(toolshopLoginPage.getPasswordError()).toBeVisible();
  await expect(toolshopLoginPage.getPasswordError()).toContainText(/password.*required/i);
});

Then('the Toolshop email format validation is displayed', async ({ toolshopLoginPage }) => {
  await expect(toolshopLoginPage.getEmailError()).toBeVisible();
  await expect(toolshopLoginPage.getEmailError()).toContainText(/email.*(format|valid)/i);
});

Then('the Toolshop password input is masked', async ({ toolshopLoginPage }) => {
  await expect(toolshopLoginPage.getPasswordInput()).toHaveAttribute('type', 'password');
});

When('the customer enters a Toolshop password', async ({ toolshopLoginPage }) => {
  await toolshopLoginPage.enterPassword(requiredVariable('TOOLSHOP_LOGIN_PASSWORD'));
});

When('the customer follows the Toolshop {string} link', async ({ toolshopLoginPage }, value: string) => {
  await toolshopLoginPage.followLink(destination(value));
});

Then('the Toolshop {string} destination is displayed', async ({ toolshopLoginPage, page }, value: string) => {
  const target = destination(value);
  await expect(page).toHaveURL(`https://practicesoftwaretesting.com/auth/${target === 'registration' ? 'register' : 'forgot-password'}`);
  await expect(toolshopLoginPage.getDestinationHeading(target)).toBeVisible();
});
