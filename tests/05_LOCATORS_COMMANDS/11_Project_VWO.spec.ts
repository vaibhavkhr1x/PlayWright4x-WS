import {test, expect, Locator} from '@playwright/test'

test("Verifying VWO login", async({page})=>{
    await page.goto("https://app.wingify.com/#/login",{waitUntil:"domcontentloaded",timeout:90000});
    
    let usernameInput:Locator = page.locator("#login-username"); 
    await usernameInput.waitFor({state:'visible',timeout:90000});
    // page.lactor() method only takes css and xpath
    //CSS selector syntax - #attribute value
    //we can also store this webelement in a variable.
    //since this is typescript, we'll define the type of userInput, that is
    //Locator. it works without doing so too but its a good practic.
    await usernameInput.fill("abc@gmail.com");

    let userPassword:Locator = page.locator("#login-password");
    await userPassword.waitFor({state:'visible',timeout:90000});
    await userPassword.fill("123");

    let submitBTN:Locator = page.locator("#js-login-btn");
    await submitBTN.waitFor({state:'visible',timeout:90000});
    await submitBTN.click();
    
    let errorElement = page.locator("#js-notification-box-msg");
    await page.waitForTimeout(3000);
    //Assertion adding
    await expect(errorElement).toContainText("Your email, password, IP address or location did not match");
    //.toContainText("your email......") means the error element should contain
    // text "your email......".

})