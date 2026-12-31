//using page.locator(css selector).all() and page.locator(css selector).allInnerTexts()


import {test, expect} from '@playwright/test'

test("Handling Multiple Elements", async({page})=>{

    const timeout = 30_000;
    page.setDefaultNavigationTimeout(timeout);
    page.setDefaultTimeout(timeout);

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",{waitUntil:"domcontentloaded",timeout});

    const linksText = await page.locator('a.list-group-item').allInnerTexts();
    //the return type of innerText() is Promise<string>.
    //this means rightpanelLinks stores a string array.
    console.log(linksText.length);
    //printing the length, since it's an array
    for(let linkText of linksText){
        console.log(linkText);
    }
    //printing each ealement of array by storing each value in 'link' one by one.

    for(let linkText of linksText){
        if(linkText === "Forgotten Password"){
            await page.getByText(linkText).first().click();
        }
    }

    const links = await page.locator('a.list-group-item').all();
    //.all() gives an array of links
    for(let link of links){
        console.log(await link.getAttribute('href'));
    }





})