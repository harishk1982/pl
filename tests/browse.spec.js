import{test,expect} from '@playwright/test';
test('one',async({page})=>{
    await page.goto('https://google.com');
    console.log('Navigated to Google');
});