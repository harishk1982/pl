const {test,expect } = require ('@playwright/test');

 async function dropdown(page,str){
const dp= page.locator('xpath=//select[@id="country"]');
const options = await page.locator('xpath=//select[@id="country"]/option').allInnerTexts();
console.log("total number of options in dropdown is: "+ await options.length);
for (let i=0;i< options.length;i++) {

    if(options[i].includes(str)){
        console.log("Found " + str + " in the dropdown");
        await dp.selectOption({label:options[i]});
        await expect(dp.locator('option:checked')).toHaveText(options[i]);
        break;
    } 
 }
 }

 async function openbrowser(page){
await page.goto("https://testautomationpractice.blogspot.com/");
}

async function Entername(page,str1){
const name=page.locator('//input[@placeholder="Enter Name"]');
await name.fill(str1)
await expect(name).toHaveValue(str1);
}

async function EnterEmail(page,mail){
const email=page.locator('//input[@placeholder="Enter EMail"]');
await email.fill(mail)
await expect(email).toHaveValue(mail);
}
async function selectday(page,str2){

    const checkbox=page.locator('//div[@class="form-check form-check-inline"]//input[@type="checkbox"]');
    for (let i=0;i< await checkbox.count();i++){
    console.log("checkbox name is: "+ await checkbox.nth(i).getAttribute('value'));

}
}

test('dropdownn',async({page})=>{
await openbrowser(page);
await Entername(page,"Rohit");
await EnterEmail(page,"rohit@example.com");
await selectday(page,"monday");
await dropdown(page,"Japan");

await page.waitForTimeout(5000);
}
)

