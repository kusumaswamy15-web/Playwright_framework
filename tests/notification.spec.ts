import{test} from "@playwright/test"
test("notification",async({browser})=>{
let context=await browser.newContext({permissions: ["notifications"]})
    let page=await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
await page.getByRole("button", { name: "Notification" }).click()
await page.waitForTimeout(5000);
let result= await page.evaluate(()=>Notification.permission)
console.log(result)

// revoking the permission
await context.clearPermissions()
let result1= await page.evaluate(()=>Notification.permission)
console.log(result1)
})



