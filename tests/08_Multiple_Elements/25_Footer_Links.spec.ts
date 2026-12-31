import {test,expect} from '@playwright/test'

test("Testing Footer Links", async({page})=>{

    const timeout = 30_000;
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",{waitUntil:'domcontentloaded',timeout});

    let footerList = await page.locator('footer a').all();

    for(let footer of footerList){
        console.log(await footer.getAttribute('href'));
    }


})