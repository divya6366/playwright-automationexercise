import { test, expect } from '@playwright/test';
import contactUsData from '../data/contactUsData.json';
import { ContactUsPage } from '../pages/contactUsPage';

let contactUsPage;

test.describe('Contact us - Form', () =>
{
    test.beforeEach(async ({page}) => { 
        contactUsPage = new ContactUsPage(page);
        await contactUsPage.goto();
    });

    test('fill contact form', async () => {
         await contactUsPage.submitForm(contactUsData);
         await expect(contactUsPage.successMsg).toBeVisible();
         await expect(contactUsPage.successMsg).toHaveText('Success! Your details have been submitted successfully.');


    });
});