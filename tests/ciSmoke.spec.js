import { test, expect } from '@playwright/test';

test('should add a todo item @ci', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Learn GitHub Actions');
    await input.press('Enter');

    await expect(page.getByText('Learn GitHub Actions')).toBeVisible();
});