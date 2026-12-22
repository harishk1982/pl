const { test } = require('@playwright/test');

test('table', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const tableRows = page.locator('//div//table[@name="BookTable"]//tr');
  const tableHead = page.locator('//div//table[@name="BookTable"]//tr//th');
  console.log("Total number of rows in the table is: " + await tableRows.count());
  const tableData = page.locator('//div//table[@name="BookTable"]//tr//td');
  console.log("Total number of cells in the table is: " + await tableData.count());

  outerloop:
  for (let i = 1; i < await tableRows.count(); i++) {
    for (let j = 0; j < await tableHead.count(); j++) {
      const headerText = await tableHead.nth(j).textContent();

      if (headerText.trim() === "Author") {
        const authorName = await tableRows.nth(i).locator('td').nth(j).textContent();
        console.log("Author name is: " + authorName);
        break outerloop;
      }
    }
  }
});
