import{test }from "@playwright/test";
test("auto_waits",async({page})=>{
    await page.setDefaultTimeout(20000)
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.getByLabel("User", { exact: true }).fill("student",{timeout:10000})
    await page.getByLabel("Password").fill("Password123")
    await page.getByRole("button", { name: "Submit" }).click()
})
