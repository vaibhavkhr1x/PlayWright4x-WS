import {test, expect} from '@playwright/test'

test.use({
        screenshot:'on',
        video:'on'
    })

test("Testing BSTACK DEMO", async({page})=>{

    const timeout = 30_000;
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);

    await test.step("Step 1 : Navigation",async({})=>{
        await page.goto("https://bstackdemo.com/signin",{waitUntil:'domcontentloaded',timeout});
    })


    await test.step("Step 2 : Filling Username",async({})=>{
        await page.getByText('Select Username').click();
        await page.getByText('demouser',{exact:true}).click();
    })

    await test.step("Step 3 : Filling Password",async({})=>{
        await page.getByText('Select Password').click();
        await page.getByText('testingisfun99',{exact:true}).click();
    })

    await test.step("Step 4 : Clicking Login BTN",async({})=>{
        await page.getByRole('button',{'name':'Log In',exact:true}).click();
    })

    await test.step("Step 5 : Adding to Cart",async({})=>{
        await page.locator('[id="1"]').getByText('Add to cart').click()
    })

    await test.step("Step 6 : Checking Out",async({})=>{
        await page.getByText('Checkout').click();
    })

    await test.step("Step 7 : Filling Personal Info",async({})=>{
        await page.getByRole('textbox',{name:'First Name'}).fill("Jane");
        await page.getByRole('textbox',{name:'Last Name'}).fill("Doe");
        await page.getByRole('textbox',{name:'Address'}).fill("123 Main Street");
        await page.getByRole('textbox',{name:'State/Province'}).fill("California");
        await page.getByRole('textbox',{name:'Postal Code'}).fill("90210");
    })

    await test.step("Step 8 : Submitting",async({})=>{
        await page.getByRole('button',{name:'Submit'}).click();
    })

    await test.step("Step 9 : Confirmation",async({})=>{
        await expect(page).toHaveURL("https://bstackdemo.com/confirmation");
    })

})