import{test} from '@playwright/test';
test("swag labs login", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();

  //await page.locator('[data-test="shopping-cart-link"]').click(); 
   await page.getByRole('button', { name: /Cart/ }).click();
  // await page.getByTestId('shopping-cart-link').click();
 await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder("First Name").fill("Kusuma");
  await page.getByPlaceholder("Last Name").fill("K");
  await page.getByPlaceholder("Zip/Postal Code").fill("500081");
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).click();
    await page.getByRole('button', { name: 'Back Home' }).click();
})