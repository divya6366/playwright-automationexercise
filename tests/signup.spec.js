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

    test('user signup page', async({page}) =>
    {
         await signupPage.signup(signupData.name, `${signupData.emailprefix}${Date.now()}${signupData.emailDomain}`)
    });
    });