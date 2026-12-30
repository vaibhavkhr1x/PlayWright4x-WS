import {test, expect} from '@playwright/test'

test("Verifying Katalon", async({page})=>{

   await page.goto("https://www.katalon-demo-cura.herokuapp.com",{waitUntil:'networkidle'});

   let appointmentBTN = page.locator("//a[@id='btn-make-appointment']");
   await appointmentBTN.click();

   let usernameInput = page.locator("//input[@id='txt-username']");
   await usernameInput.fill("John Doe");

   let passwordInput = page.locator("//input[@id='txt-password']");
   await passwordInput.fill("ThisIsNotAPassword");

   let loginBTN = page.locator("//button[@id='btn-login']");
   await loginBTN.click({button:'left'});

   let headerMSG = page.locator("//*[@id='appointment']/div/div/div/h2");

   await expect(headerMSG).toHaveText("Make Appointment");
})