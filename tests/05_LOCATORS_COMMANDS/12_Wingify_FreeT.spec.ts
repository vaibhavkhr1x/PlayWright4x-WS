import {test,expect} from '@playwright/test'

test("Wingify Free Trial error catching",async({page})=>{

    page.goto("https://wingify.com/free-trial/");
    page.waitForTimeout(9000);

    let usernameBox = page.locator("#free-trial-step1-email");
    await usernameBox.fill("adbksdakssd");

    let communicationCheckbox = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").first();
    await communicationCheckbox.click({button:'left'});

    let policyCheckbox = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox").first();
    await policyCheckbox.click({button:'left'});

    let submitButton = page.locator("#WButton WButton--full WButton--bounce-y btn-modal-form-submit").first();
    await submitButton.click({button:'left'});

    page.waitForTimeout(3000);

    let error_Element = page.locator("#C(--wingify-cherry-rich) WBodyXS Trsp(--wingify-transition-op) Trsdu(0.15s) Op(0) invalid-input+Op(1) invalid-reason").first();
    await expect(error_Element).toHaveText("The email address you entered is incorrect.");
})