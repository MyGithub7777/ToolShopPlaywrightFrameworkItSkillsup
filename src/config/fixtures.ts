import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { ToolshopLoginPage } from '../pages/ToolshopLoginPage';

type MyFixtures = {
  loginPage: LoginPage;
  toolshopLoginPage: ToolshopLoginPage;
};

export const test = base.extend<MyFixtures>({
  toolshopLoginPage: async ({ page }, use) => {
    await use(new ToolshopLoginPage(page));
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export const { Given, When, Then } = createBdd(test);
