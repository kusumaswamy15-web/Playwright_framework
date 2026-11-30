import{ test ,expect}from "@playwright/test";
test("mouse actions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.getByRole("button", { name: " yes" }).click()
    let text= 'You selected "Yes"'
    await expect(text).toContain('You selected "Yes"')



 await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.getByRole("button", { name: " Right Click" }).click({button:"right"})
    await page.getByText("Yes",{exact: true}).click({delay:5000, force:true})

})
test ("double click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.getByRole("button", { name: "Yes" }).dblclick()
    //await page.getByRole("button", { name: "Yes" }).click((clickcount: 2))
    await page.getByRole("button", { name: "No" }).click({clickCount:2})
    
})
 test.only("hover",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    await page.locator("#circle").hover()
    await page.mouse.down()
    await page.waitForTimeout(5000)
    await page.mouse.up()
    await page.locator("#circle").click({ delay: 5000 })


    

 })
    