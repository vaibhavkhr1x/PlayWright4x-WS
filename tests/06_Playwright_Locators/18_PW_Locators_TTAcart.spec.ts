import {test, expect} from '@playwright/test'

test("testing tta cart", async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    await page.getByRole('textbox',{name:'Username'}).fill("vaibhavkhrpro@gmail.com");

    await page.getByRole('textbox',{name:'Password'}).fill("vaibhavkhrpro");

    await page.getByRole('button',{name:'Login'}).click({button:'left'});

     let errorTEXT = await page.getByRole('alert').textContent();
    //let errorTEXT = page.getByRole('alert').filter({hasText:"Epic sadface: Username and password do not match any user in this service"});

    console.log(errorTEXT);

    expect(errorTEXT).toBe("Epic sadface: Username and password do not match any user in this service");
    //await expect(errorTEXT).toHaveText("Epic sadface: Username and password do not match any user in this service");
})
