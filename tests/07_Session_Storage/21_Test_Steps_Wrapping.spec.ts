import {test, expect} from '@playwright/test'

test.use({
    screenshot: 'on',
    video: 'on'
})

test("Test Steps Wrapping", async({page})=>{

    await test.step("Step 1 : Navigating", async({})=>{ //clearly mention steps in the report
         await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    })

    await test.step("Step 2 : Filling Username", async({})=>{
        await page.getByRole('textbox',{name:'Username'}).fill("vaibhavkhrpro@gmail.com");
    });

    await test.step("Step 3 : Filling Password", async({})=>{
        await page.getByRole('textbox',{name:'Password'}).fill("vaibhavkhrpro");
    });

    await test.step("Step 4 : Clicking", async({})=>{
        await page.getByRole('button',{name:'Login'}).click({button:'left'});
    });

    await test.step("Step 5 : Text Fetching and Assertion", async({})=>{
        let errorTEXT = await page.getByRole('alert').textContent();
        console.log(errorTEXT);
        expect(errorTEXT).toBe("Epic sadface: Username and password do not match any user in this service");
    });


})
