import { chromium } from "@playwright/test";

async function multiUserTest() {
    let browser = await chromium.launch({headless:false}); // a browser is created

    let adminContext = await browser.newContext(); //a context is created from the browser
    let adminPage = await adminContext.newPage(); //a page is created from the context.
    await adminPage.goto("https://www.vwo.com/login");
    console.log("Admin: on login page");

    let viewerContext = await browser.newContext(); //2nd context is created from the same browser
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://www.vwo.com/login");
    console.log("Viewer: on login page");

}

multiUserTest();