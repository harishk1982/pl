const { test, expect } = require('@playwright/test');

test('Home Page', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    const title = await page.title();
    expect(title).toBe('STORE');
   expect(await page.locator("//div[@class='list-group']/a[text()='Phones']").textContent()).toBe('Phones');

}

)