import{Locator, Page} from "@playwright/test";

class LoginPage1 {
   page: Page;
   firstname: Locator;
   lastname: Locator;
   email: Locator;
   gender: Locator;
   mobile: Locator;
   dob: Locator;
   subjects: Locator;
   hobbies: Locator;
   adress: Locator;
   submitbtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstname = page.getByPlaceholder("First Name");
        this.lastname = page.getByPlaceholder("Last Name");
        this.email = page.getByPlaceholder("name@example.com");
        this.gender = page.getByLabel("Female", { exact: true });
        this.mobile = page.getByPlaceholder("Mobile Number");
        this.dob = page.locator("#dateOfBirthInput");
        this.subjects = page.locator("##subjectsContainer");
        this.hobbies = page.locator("#hobbies-checkbox-2");
        this.adress = page.getByPlaceholder("Current Address");
        this.submitbtn = page.locator("#submit");
    }
}
export default LoginPage1;
