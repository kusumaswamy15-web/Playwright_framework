import{test} from '@playwright/test';
test("swag labs login", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    const a= await page.locator("//div").allTextContents();
    console.log(a);

})

