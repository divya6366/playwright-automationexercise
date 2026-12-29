import { test } from '@playwright/test';

test('check what the site returns @ci', async ({ request, page }) => {
    const response = await request.get('https://automationexercise.com/api/productsList');
    const body = await response.text();
    console.log('API status:', response.status());
    console.log('API body:', body.slice(0, 300));

    await page.goto('https://automationexercise.com', { waitUntil: 'domcontentloaded' });
    console.log('Page title:', await page.title());
    console.log('Page text:', (await page.locator('body').innerText()).slice(0, 300));
});