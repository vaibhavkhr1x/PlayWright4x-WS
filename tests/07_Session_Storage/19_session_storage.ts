import { chromium } from "@playwright/test";
import dotenv from 'dotenv'

dotenv.config();

function requireEnv(name:string):string{
    const value = process.env[name];
    return value!; //return value could be a string or undefined, that's why value!
}

const WINGIFY_USER_NAME = requireEnv('WINGIFY_USER');
const WINGIFY_PASS_WORD = requireEnv('WINGIFY_PASSWORD');

async function saveSession() {
    let browser = await chromium.launch({headless:false});
    let context = await browser.newContext();
    let page = await context.newPage();

    const timeout = 30_000;
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);

    await page.goto("https://app.wingify.com/#/login",{waitUntil:'domcontentloaded',timeout});

    await page.fill("//input[@data-qa='hocewoqisi']",WINGIFY_USER_NAME);
    await page.fill("//input[@data-qa='jobodapuxe']",WINGIFY_PASS_WORD);
    await page.click("//button[@data-qa='sibequkica']",{button:"left"});
    await page.waitForURL(/#\/dashboard|home/);

    await context.storageState({path:'.user-session.json'});
    console.log("session saved in user-session.json");

    await browser.close();
}

saveSession();