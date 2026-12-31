//using page.locator(css selector).filter({hasText:'exact visible text'})

import {test,expect} from '@playwright/test'

test("ME Handling using Filter", async({page})=>{

    const timeout = 30_000;
    page.setDefaultNavigationTimeout(timeout);
    page.setDefaultTimeout(timeout);

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",{waitUntil:'domcontentloaded',timeout});

   /* let rpanellinksText = page.locator('a.list-group-item')
    let neededlink = rpanellinksText.filter({hasText:'Forgotten Password'});
    await neededlink.click() 
    */

    await page.locator('a.list-group-item').filter({hasText:'Forgotten Password'}).click();

    /* suppose there are 4 options where 3 has similar names like 'Forgotten username',
    'Forgotten password', 'Forgotten history' and 'about us'. In such scenario, we can use
    page.locator(css selector).filter({hasNotText:'Forgotten'}) and it will give 'about us' */




})