import { test, expect } from "@playwright/test";
test.skip("assertions", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui");
    await expect(page).toHaveURL("https://demoapps.qspiders.com/ui");
    await expect(page).toHaveTitle("DemoApps | Qspiders | Text Box");
    await expect(page.getByPlaceholder("Enter your name", { exact: true})).toBeVisible();
    await page.getByPlaceholder("Enter your name", { exact: true}).fill("Kusuma");
    await expect(page.getByPlaceholder("Enter your name", { exact: true})).toHaveValue("Kusuma");
    await expect(page.locator("//button[text()='Register']")).toContainText("Register");  
    await page.screenshot({ path: "screenshot.png/ss1.png"});
    await expect(page.locator("//button[text()='Submit']")).toBeVisible({ timeout: 10000});



})

test("non retry assertion", async ({ page }) => {
await page.goto("https://demoapps.qspiders.com/ui");
await page.getByPlaceholder("Enter your name", { exact: true}).fill("Kusuma");
const text = await page.getByPlaceholder("Enter your name", { exact: true}).inputValue();
await expect(text).toBe("Kusuma");

})

