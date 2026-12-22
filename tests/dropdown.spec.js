const { test, expect } = require('@playwright/test');

async function selectDropdownOption(page, text) {
  const dropdown = page.locator('xpath=//select[@id="country"]');
  const options = await dropdown.locator('option').allInnerTexts();
  console.log("total number of options in dropdown is: " + options.length);

  for (const option of options) {
    if (option.includes(text)) {
      console.log("Found " + text + " in the dropdown");
      await dropdown.selectOption({ label: option });
      await expect(dropdown.locator('option:checked')).toHaveText(option);
      break;
    }
  }
}

async function enterName(page, nameValue) {
  const name = page.locator('//input[@placeholder="Enter Name"]');
  await name.fill(nameValue);
  await expect(name).toHaveValue(nameValue);
}

async function enterEmail(page, emailValue) {
  const email = page.locator('//input[@placeholder="Enter EMail"]');
  await email.fill(emailValue);
  await expect(email).toHaveValue(emailValue);
}

async function logCheckboxes(page) {
  const checkboxes = page.locator('//div[@class="form-check form-check-inline"]//input[@type="checkbox"]');
  for (let i = 0; i < await checkboxes.count(); i++) {
    console.log("checkbox name is: " + await checkboxes.nth(i).getAttribute('value'));
  }
}

test('dropdownn', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await enterName(page, "Rohit");
  await enterEmail(page, "rohit@example.com");
  await logCheckboxes(page);
  await selectDropdownOption(page, "Japan");
});

