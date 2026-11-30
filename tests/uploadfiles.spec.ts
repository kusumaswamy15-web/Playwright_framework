import{test} from "@playwright/test"
import path from "path"
test("upload files",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
