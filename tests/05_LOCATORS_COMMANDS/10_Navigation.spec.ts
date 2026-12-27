import{test, expect} from '@playwright/test'

test("Verify the title", async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    console.log(await page.title());

})

test("Learnig GoTo", async({page})=>{
    await page.goto("URL",
        {
            referer :"previous URL", //previous page is the referer
            //like going to a website by searching on google.
            //referer can be found in the network tab
            timeout :3500,
            waitUntil: "load" //default value is load

        });
});
//if we open a page through google, it looks might differ and when through bing, it might differ
//this is where referer comes in picture.
//since, .goto function returns a response object, we can store and print it also

test("Learnig GoTo with options", async({page})=>{
    const response = await page.goto("URL",
        {
            referer :"previous URL",
            timeout :2500,
            waitUntil: "networkidle"
        });
    console.log(response);
});