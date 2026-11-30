import { test} from '@playwright/test';
test('get by methods', async ({ page }) => {

    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByLabel("Email", { exact: true }).fill("kusuma@gmail.com");
    await page.getByPlaceholder("••••••").fill("Kusuma@123");
    await page.getByRole("button",{ name:"Sign In", exact: true }).click();
    await page.getByTestId("nav-events").click();
    await page.getByTestId("book-now-btn").nth(1).click();
    await page.getByRole("button", { name: "+" }).click();
    await page.getByPlaceholder("Your full name", { exact: true }).fill("Kusuma");
    await page.getByTestId("customer-email" ).fill("kusuma@gmail.com");
    await page.getByPlaceholder("+91 98765 43210", { exact: true }).fill("9876543210");
    await page.getByRole("button", { name: "Confirm Booking" }).click();
    await page.getByRole("button", { name: "View My Bookings" }).click();
    await page.getByRole("button", { name: "Cancel Booking" }).nth(0).click();
    await page.getByTestId("confirm-dialog-yes").click();
    await page.getByRole("button", { name: "Logout" }).click();

    
});
