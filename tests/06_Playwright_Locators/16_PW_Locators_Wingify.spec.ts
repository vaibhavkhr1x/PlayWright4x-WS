import {test, expect} from '@playwright/test'

test("Verifying wingify app", async({page})=>{

    await page.goto("https://app.wingify.com/#/login");

    let emailINPUT = page.getByRole("textbox",{name:"Email address", exact:true});
    //inputbox is textbox in aria, we picked up name from the elements
    await page.pause();
    await emailINPUT.fill("shichan@nohara.com");

    let passwordINPUT = page.getByRole("textbox",{name:"Password", exact:true})
    await passwordINPUT.fill("anything");

    let rememberME = page.locator('.checkbox-radio-icon > use').first();
    await rememberME.click();

    let signINBTN = page.getByRole('button',{name:'Sign in',exact:true});
    await signINBTN.click();

    await page.pause();

    let errorTEXT = page.getByText("Your email, password, IP");

    await expect(errorTEXT).toHaveText("Your email, password, IP address or location did not match");


})