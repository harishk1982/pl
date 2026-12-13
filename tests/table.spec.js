const {test,expect }=require('@playwright/test');

test('table',async ({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");

    const tableRows = await page.locator('//div//table[@name="BookTable"]//tr');
    const tablehead = await page.locator('//div//table[@name="BookTable"]//tr//th');
    console.log("Total number of rows in the table is: "+ await tableRows.count());
    const tabledata = await page.locator('//div//table[@name="BookTable"]//tr//td');
     console.log("Total number of cells in the table is: "+ await tabledata.count());
     outerloop:
for (let i=1;i< await tableRows.count();i++){

for (let j=0;j< await tablehead.count();j++){
        const headerText = await tablehead.nth(j).textContent();

    if(headerText.trim() === "Author"){   
        const authorName = await tableRows.nth(i).locator('td').nth(j).textContent();
        console.log("Author name is: " + authorName);
        break outerloop;
    }
}

}
}
)
