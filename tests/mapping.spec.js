const {test, expect} = require('@playwright/test');                           

test('mapping', async({page})=>{

const list=new Map()

list.set("name","Rohit");
list.set("email","rohit@example.com");
for(const [key,value] of list.entries())
    
    {
        console.log(key + ": " + value);

}
}
)