import {test, expect} from '@playwright/test';
import signupData from '../data/signupData.json';
import { SignupPage } from '../pages/signupPage';

let signupPage;

test.describe('Signup', () => {
    test.beforeEach(async ({page}) =>
    {
        signupPage = new SignupPage(page);
        await signupPage.goto();
    });

    test('user signup, account details, delete actions', async({page}) =>
    {
        const email = `${signupData.emailprefix}${Date.now()}${signupData.emailDomain}`;
         await signupPage.signup(signupData.name, email);
         await expect(signupPage.accountInfoHeading).toBeVisible();
         await expect(signupPage.name).toHaveValue(signupData.name);
         await expect(signupPage.email).toHaveValue(email);
         await signupPage.accountdetails(signupData.accountDetails);
         await expect(signupPage.accountCreatedMessage).toBeVisible();
         await signupPage.deleteAccount();
         await expect(signupPage.accountDeletedMsg).toBeVisible();

    });
    });