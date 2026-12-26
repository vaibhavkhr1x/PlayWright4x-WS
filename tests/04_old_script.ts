import { chromium, Browser, BrowserContext,Page } from "@playwright/test";

async function run(){
    let browser: Browser = await chromium.launch({headless:false});
    let userContext: BrowserContext = await browser.newContext();
    let userPage: Page = await userContext.newPage();

    await userPage.goto("https://www.vwo.com");
    console.log("Title: "+await userPage.title());

    await userPage.close();
    await userContext.close();
    await browser.close();
}

run();