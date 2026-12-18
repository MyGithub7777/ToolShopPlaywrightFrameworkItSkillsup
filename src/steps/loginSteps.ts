import { expect } from '@playwright/test';
import { Given, When, Then } from '../config/fixtures';

Given('user navigates to login page', async ({ loginPage }) => {
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ loginPage }) => {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  if (!username || !password) {
    throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD in .env');
  }
  await loginPage.enterUsernameInInput(username);
  await loginPage.enterPasswordInInput(password);
});

When('user clicks on login button', async ({ loginPage }) => {
  await loginPage.clickOnLogin();
});

Then('user should see the authenticated page', async ({ loginPage }) => {
  await expect(loginPage.getAuthenticatedPageMarker()).toBeVisible();
});
