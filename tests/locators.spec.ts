// import{test} from '@playwright/test';
// test('locators',async({page})=>{
// await page.goto('https://practicetestautomation.com/practice-test-login/');
// await page.locator('input#username').fill('student');
// await page.locator('input#password').fill('Password123');
// await page.locator('button#submit').click();

// });

import { test } from '@playwright/test';
test('locators', async ({ page }) => {
  await page.goto('https://eventhub.rahulshettyacademy.com/register');
  await page.locator('//input[@id="register-email"]').fill('Kusuma@gmail.com');
  await page.locator('//input[@id="register-password"]').fill('Kusuma@123');
  await page.locator('//input[@placeholder="Repeat your password"]').fill('Kusuma@123');
  await page.locator('//button[@id="register-btn"]').click();

});