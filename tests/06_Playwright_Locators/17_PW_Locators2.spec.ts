import {test, expect} from '@playwright/test'

test("verifying tta",async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter?");

    let emailtext = page.getByRole('textbox',{name:'Email Address',exact:true})
    await emailtext.fill("vaibhavkhrpro@gmail.com");

    let passwordtext = page.getByRole('textbox',{name:'Password',exact:true});
    await passwordtext.fill("randompassword");

    let signinBTN = page.getByRole('button',{name:'Login to Practice Account',exact:true})

})
