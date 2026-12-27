import {test, expect} from '@playwright/test';

test("Verify", async({page})=>{});

test.skip("checkout", async({page})=>{});

test.only("login as vaibhav", async({page})=>{});

test.fail("cart total is wrong : BUG", async({page})=>{
    expect(90).toBe(100); //actually returns 90
})

test("mobile layout", async({page, browserName})=>{
    test.fixme(browserName === "webkit","safari renders differently");
    //if it is a safari, i've to fix it.
    await page.goto("https://www.wwe.com");
});

test("slow report", async({page})=>{
    test.slow(); //3x timeout
})