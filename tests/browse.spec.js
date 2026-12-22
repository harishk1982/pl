import { test } from '@playwright/test';

test('one', async ({ page }) => {
    await page.goto('https://google.com');
    console.log('Navigated in to Google');
});