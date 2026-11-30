import{test}from "@playwright/test";
test("practice",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByPlaceholder("Enter Name").fill("Kusuma")
    await page.getByPlaceholder("Enter Email").fill("kusumaswamy15@gmail.com")
    await page.getByPlaceholder("Enter Phone").fill("5787929898")
    await page.locator('#textarea').fill('Hello Playwright');
    await page.locator('#female').check();
    await page.getByRole('checkbox', { name: 'Monday' }).check();
    await page.locator('#country').selectOption({ label: 'India' });
    await page.locator('#colors').selectOption(['red', 'blue', 'green']);
    await page.getByLabel('Sorted List:').selectOption('lion');
    await page.locator('#datepicker').fill('10/30/2026');
    await page.locator('.submit-btn').click();
})
