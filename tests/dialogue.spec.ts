import{test,expect} from "@playwright/test"
test("window handle",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole("button", { name: "Simple Alert" }).click()
    await page.waitForTimeout(5000);
    await page.getByRole("button", { name: "Confirmation Alert" }).click()
    await page.waitForTimeout(5000);
    await page.getByRole("button", { name: "Prompt Alert" }).click()
    await page.waitForTimeout(5000);
})

test("dialogues",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",async(dialog)=>{
        console.log(dialog.message())
        await dialog.accept()
    })
})

