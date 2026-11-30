import{test,expect} from "@playwright/test"

test("window handle",async({page})=>{

    await page.goto("https://demoqa.com/browser-windows")
    const newwindows=page.waitForEvent("popup")
    await page.getByText("New Window", { exact: true }).click()
    const page2=await newwindows
   
    console.log(await page2.locator("#sampleHeading").textContent())
    await expect(page2.locator("#sampleHeading")).toContainText("This is a sample page")
    

})