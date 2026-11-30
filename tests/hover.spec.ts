import {test} from "@playwright/test";
test("hover_action",async({page})=>{
    await page.goto("https://tutorialsninja.com/demo/");
    await page.getByRole("link", { name: "Desktops" }).hover()
})

test("bounding box",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
   let box=  await page.locator('.w-6.h-6.mt-4.absolute.ml-72.cursor-pointer').boundingBox();
   console.log(box);

   await page.locator('.w-6.h-6.mt-4.absolute.ml-72.cursor-pointer').hover()
   await page.mouse.move(734.984375,248.46875)
})

   test("scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
     await page.setViewportSize({width: 400, height: 600})
    await page.locator('[type="checkbox"]').scrollIntoViewIfNeeded()

    await page.locator('[type="checkbox"]').click()
})

test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    await page.getByText('Drag Me',{exact:true}).hover()
    await page .mouse.down()
    await page.mouse.move(600, 300)
    await page.mouse.up()

})

test.only("drag",async({page})=>{
   await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');

const source = page.locator('.draggable')
  .filter({ hasText: /^Laptop Charger$/ });

const target = page.locator('.column-header')
  .filter({ hasText: /^Laptop Accessories$/ });

await source.dragTo(target);
})
