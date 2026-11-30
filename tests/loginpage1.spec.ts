import{test} from "@playwright/test";
import LoginPage1 from "../pageobjectmodel/loginpage1";

test("Login Test", async ({ page }) => {
    const loginPage1 = new LoginPage1(page);
    await page.goto("https://demoqa.com/automation-practice-form");
    await loginPage1.firstname.fill("John");
    await loginPage1.lastname.fill("Doe");
    await loginPage1.email.fill("kusumaswamy15@gmail.com");
    await loginPage1.gender.click();
    await loginPage1.mobile.fill("1234567890");
   
});
