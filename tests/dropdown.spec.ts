import{test} from "@playwright/test";
test("dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.locator('#select3').selectOption({ value: "India" });
    await page.locator('#select5').selectOption({ value: "Karnataka" });
})


test.only("custom dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=nike+shoes&crid=1FJ0FZ9SVP5P7&sprefix=%2Caps%2C223&ref=nb_sb_ss_recent_1_0_recent")  
    await page.locator('#a-autoid-0-announce').click({force:true})
    await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()

    let options=await page.locator('//a[@class="a-dropdown-link"]').all()
    
    for(let option of options){
        let text=await option.textContent()
        if(text!.includes("Best ")){
            await option.click()
        
        }
    }
})

test("auto suggest dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/")

    await page.getByPlaceholder("Search Amazon.in", { exact: true }).fill("nike shoes")
    