import{test,expect} from "@playwright/test";
test("loginfunction", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui");
    await expect(page).toHaveURL("https://demoapps.qspiders.com/ui");
    await expect(page).toHaveTitle("DemoApps | Qspiders | Text Box");
    await expect(page.getByPlaceholder("Enter your name", { exact: true})).toBeVisible();
    
})
