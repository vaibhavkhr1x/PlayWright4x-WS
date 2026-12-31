/* //table[@id='customers']/tbody/tr[5]/td[2]
above is a relative xpath for the table which had 7 rows and
3 column/data.

dynamic path for it would be - 
//table[@id='customers']/tr[i]/td[j]
where i = 1-7 and j = 1-3

const firstPart = "//table[@id='customers']/tr["

const secondPart = "]/td["

const thirdPart = "]"

everything in between is i and j */

import {test,expect} from '@playwright/test'

test("Handling WebTable", async({page})=>{

    const timeout = 30_000;
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);

    await page.goto("https://awesomeqa.com/webtable.html",{waitUntil:'domcontentloaded',timeout});

    const firstPart = "//table[@id='customers']/tbody/tr["

    const secondPart = "]/td["

    const thirdPart = "]"

    const number_of_rows = await page.locator("//table[@id='customers']/tbody/tr").count();
    console.log(number_of_rows);

    const number_of_columns = await page.locator("//table[@id='customers']/tbody/tr[2]/td").count();
    console.log(number_of_columns);

    for(let i=2;i<=number_of_rows;i++){
        for(let j=1;j<=number_of_columns;j++){
         const dynamicXpath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
         const dynamicXpathText = await page.locator(dynamicXpath).innerText();

         if(dynamicXpathText.includes('Helen Bennett')){
            const countryPath = `${dynamicXpath}/following-sibling::td`;
            console.log(await page.locator(countryPath).innerText());
            const companyPath = `${dynamicXpath}/preceding-sibling::td`;
            console.log(await page.locator(companyPath).innerText());
         }

        }
    }



})