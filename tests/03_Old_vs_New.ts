import { chromium } from "@playwright/test";

async function multiUserTesr() {
    let browser = await chromium.launch({headless:false}); // a browser is created
    let adminContext = await browser.newContext(); //a context is created from the browser
    let Page = await adminContext.newPage(); //a page is created from the context.
}
//earlier, this is how page fixture was created. now below code is used directly.

import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
