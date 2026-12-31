import {test,expect} from '@playwright/test'

test("WebTable handling Filter", async({page})=>{

    await page.goto("https://awesomeqa.com/webtable.html");

    const helenRow = page.locator("//table[@id='customers']/tbody/tr").filter({hasText:'Helen Bennett'});

    const helenCountry = await helenRow.locator('td').nth(2).innerText();

    console.log(helenCountry);

    const helenCompany = await helenRow.locator('td').nth(0).innerText();

    console.log(helenCompany);

    await expect(helenRow.locator('td').nth(2)).toHaveText('UK')
})