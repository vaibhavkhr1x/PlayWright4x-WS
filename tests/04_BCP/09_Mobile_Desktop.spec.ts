// One test case should run in Desktop(Full HD) and one  tc in Mobile

import {test, expect} from '@playwright/test'

//browser fixture will be used instead of page
//page fixture takes us to a fixed configurations from the configuration
//file. using browser fixture allows us to create custom contexts.

test("Desktop Full HD", async({browser})=>{
    const hdContext = await browser.newContext({
        //specifications of the context
        viewport : {width:1920, height:10080},
        locale : "fr-FR",
        timezoneId : "Europe/Paris",
        geolocation : {latitude : 48.8566, longitude : 2.3522},
        permissions : ["geolocation"]
    });

    const hdPage = await hdContext.newPage();
    await hdPage.goto("https://www.vwo.com/#login");
    await hdContext.close();
});

test("Mobile View", async({browser})=>{
    const mobileContext = await browser.newContext({
        viewport : {height:375,width:667},
        userAgent : "Mozilla 5.0", //+detailed description of the OS
        deviceScaleFactor : 2,
        isMobile : true,
        hasTouch: true
    });

    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto("https://www.vwo.com/#login");
    await mobileContext.close();
})

//this was very difficult to achieve in selenium
//if we use a browser fixture, we can customise the context size, location
//and many other specifications.