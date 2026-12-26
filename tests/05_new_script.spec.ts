import {test, expect} from '@playwright/test'

test('Vaibhav_s first code',async({page})=>{
    await page.goto("https://www.vwo.com");
    console.log(await page.title());
});