import{test} from "@playwright/test";
import LoginPage from "../pageobjectmodel/loginpage";
import data from"../DDT/jsondata.json"
test("Login Test", async ({ page }) => {
    //creatte object of login page
   let loginpage = new LoginPage(page);
   await page.goto("https://practicetestautomation.com/practice-test-login/");
    await loginpage.txtusername.fill("student");
    await loginpage.txtpassword.fill("Password123");
    await loginpage.submitbtn.click();
    await page.waitForURL("https://practicetestautomation.com/logged-in-successfully/");
    
}
)

test("Login Test using login method", async ({ page }) => {
    //creatte object of login page
   let loginpage = new LoginPage(page);
   await loginpage.login("https://practicetestautomation.com/practice-test-login/", "student", "Password123");
    
})
test.only("pommethod plus ddt", async ({ page }) => {
    //creatte object of login page
    for (let testdata of data.valid) {
        let loginpage = new LoginPage(page);
        await loginpage.login(testdata.url, testdata.username, testdata.password);
    }

})

test("pom+ddt ", async ({ page }) => {
    //creatte object of login page
    let loginpage = new LoginPage(page);
    for (let testdata of data.valid) {
        let url=testdata.url
        let username=testdata.username
        let password=testdata.password
        await page.goto(url);
        await loginpage.txtusername.fill(username);
        await loginpage.txtpassword.fill(password);
        await loginpage.submitbtn.click();
        await page.waitForURL("https://practicetestautomation.com/logged-in-successfully/");
    }
})

test.only("pom+ddt with invalid data", async ({ page }) => {
    //creatte object of login page
    let loginpage = new LoginPage(page);

    for (let testdata of data.invalid) {
        let url=testdata.url
        let username=testdata.username
        let password=testdata.password
        await page.goto(url);
        await loginpage.txtusername.fill(username);
        await loginpage.txtpassword.fill(password);
        await loginpage.submitbtn.click();
        await page.waitForURL("https://practicetestautomation.com/practice-test-login/");
    }
})
