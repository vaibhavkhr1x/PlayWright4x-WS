import {test, expect} from '@playwright/test'

test("verify wingify error msg", async({page})=>{

    await page.goto("https://wingify.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage",{waitUntil:'networkidle'});

    let mailInput = page.locator("//input[contains(@data-qa,'page-su-step1-v1-email')]");
    await mailInput.fill("Pussy Cat");

    let error_MSG = page.locator("//div[text()='The email address you entered is incorrect.']");
    console.log(error_MSG);

    await expect(error_MSG).toHaveText("The email address you entered is incorrect.");

    let marektCheckBox = page.locator("//input[starts-with(@id,'free-trial-step1-gdpr-consent-checkboxcu-marketing')]");
    await marektCheckBox.click({button:'left'});

    let policyCheckBox = page.locator("//input[@data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']");
    await policyCheckBox.click({button:'left'});

    //let error_MSG = page.locator("//div[text()='The email address you entered is incorrect.']");
    //console.log(error_MSG);

    //await expect(error_MSG).toHaveText("The email address you entered is incorrect.");
})