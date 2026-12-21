import {test, expect} from '@playwright/test';
import loginData from '../data/loginData.json';
import {LoginPage} from '../pages/loginPage';

let loginPage;

if (!process.env.USER_EMAIL || !process.env.USER_PASSWORD) {
  throw new Error('USER_EMAIL or USER_PASSWORD is missing. Check your .env file.');
}

test.describe('Login', () => {
  test.beforeEach(async ({page}) => {
    loginPage = new LoginPage(page);
   await loginPage.goto();
  });


test ('user can login with valid credentials', async ({page}) => {
await loginPage.login(process.env.USER_EMAIL, process.env.USER_PASSWORD);
await expect(page.getByText(loginData.loggedInText)).toBeVisible();

});
test ('user gets an error with an invalid credentials', async ({page}) => {
await loginPage.login(process.env.USER_EMAIL, loginData.invalidPassword);
await expect(page.getByText(loginData.errorMessage)).toBeVisible();
await expect(page.getByText(loginData.loggedInText)).not.toBeVisible();

});

});