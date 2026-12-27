import {test, expect} from '@playwright/test'

/* test("Valid credentials", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

test("Invalide Credentials", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

//both tests verify the same function with different credentails
//negative and positive scenario
//they can be binded/wrapped together by using test.describe

test.describe("Login Scenario", ()=>{
    test("Valid credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test("Invalide Credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});
});

//usefule for grouping testcases for scenarios like login, registration, logout etc.
//test.skip, test.fixme can also be added.

test.describe("Login Scenario", ()=>{
    test("Valid credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test("Invalide Credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test.fixme("Checkout", async({page})=>{});

    test.skip("Add to cart", async({page})=>{});
}); */

//now we have 4 test cases

//tests can be run in parallel and sequential as well

test.describe.parallel("Login Scenario - parallel", ()=>{
    test("Valid credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test("Invalide Credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test.fixme("Checkout", async({page})=>{});

    test.skip("Add to cart", async({page})=>{});
});

test.describe.serial("Login Scenario - serial", ()=>{
    test("Valid credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test("Invalide Credentials", async({page})=>{
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});

    test.fixme("Checkout", async({page})=>{});

    test.skip("Add to cart", async({page})=>{});
});
