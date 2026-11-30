import{Locator, Page} from "@playwright/test";

class LoginPage {
page1: Page;
txtusername: Locator;
txtpassword: Locator
submitbtn: Locator;

constructor(page: Page) {
    this.page1 = page;
    this.txtusername = page.getByLabel("Username", { exact: true });
    this.txtpassword = page.getByLabel("Password", { exact: true });
    this.submitbtn = page.getByRole("button", { name: "Submit" });
}
    async login(url: string, username: string, password: string) {
       await this.page1.goto(url);
       await this.txtusername.fill(username);
       await this.txtpassword.fill(password);
       await this.submitbtn.click();

       await this.page1.waitForURL("https://practicetestautomation.com/logged-in-successfully/");
    }



}
 export default LoginPage;