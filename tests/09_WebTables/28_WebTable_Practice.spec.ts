import {test} from '@playwright/test'

test("WebTable Practice", async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    await page.locator('//table[@aria-label="Employee Management System table"]/tbody/tr').filter({
        hasText:'Kabir Khan'}).locator('//td[1]/input').check();

    await page.pause();
})