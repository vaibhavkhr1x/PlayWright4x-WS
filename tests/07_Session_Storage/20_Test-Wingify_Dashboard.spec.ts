import {test, expect} from '@playwright/test'


test.use({ //by using this, we won't see the login page and navigated directly to the dashboard page
    storageState: '.user-session.json',
    screenshot: 'on'
})



test("verifying wether login is reqd or not", async({page})=>{

    const timeout = 30_000;
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1322907",{waitUntil:'domcontentloaded',timeout});
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded, no login required");
    await page.pause();
})

//using session storage, we can execute multiple test cases here without
//needing to put credentials everytime.
//this makes testing faster.
//But this doesn't work on all the websites.
