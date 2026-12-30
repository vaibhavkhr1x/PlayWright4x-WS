import {test, expect} from '@playwright/test'

test("Verifying sign in", async({page})=>{

    await page.goto("https://app.wingify.com/#/login");
    //page.waitForTimeout(5000);

    let emailInput = page.locator("//input[@id='login-username']");
    await emailInput.fill("asd@dsfd.com");
    //page.waitForTimeout(2000);

    let passwordInput = page.locator("//input[@id='login-password']");
    await passwordInput.fill("asdsasafdsf");
    //page.waitForTimeout(2000);

    let rememberMeBox = page.locator("//span[@class='checkbox-radio-button ng-scope']").first();
    await rememberMeBox.click({button:'left'});
    //page.waitForTimeout(2000);

    let signInBtn = page.locator("//span[@data-qa='ezazsuguuy']");
    await signInBtn.click({button:'left'});
    //page.waitForTimeout(2000);

    let error_Dsiplay = page.locator("//div[@data-qa='rixawilomi']");

    await expect(error_Dsiplay).toHaveText("Your email, password, IP address or location did not match");

})