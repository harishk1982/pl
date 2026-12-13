

const { test, expect } = require('@playwright/test');

function Duplicate(str){
const freq=new Map();
for(const num of str){
freq.set(num,(freq.get(num) || 0)+1);
}

for(const [num, chk] of freq.entries())
    {
let count=0;
if(chk>1)
{
    console.log("number is duplicate: " +num);
    count++;
}
       }
}   

test('check duplicate characters', async () => {
  Duplicate("hello");
});