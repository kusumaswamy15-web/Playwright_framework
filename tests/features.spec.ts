import{test} from "@playwright/test";
test("url", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui");
})
