import { test, expect } from '@playwright/test';

test('Rahulshettyacademy', async ({ page }) => {

await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
await expect(page).toHaveURL(/auth\/login/);
await page.getByPlaceholder('email@example.com').fill('kusumaswamy15@gmail.com');
await page.getByPlaceholder('enter your passsword').fill('Kusuma@8892');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/dashboard/);
await expect( page.getByText('ADIDAS ORIGINAL', { exact: true })).toBeVisible();
const productCard = page.locator('.card-body').filter({ hasText: 'ADIDAS ORIGINAL' });
await expect(productCard).toBeVisible();
await productCard.getByRole('button', { name: /Add to Cart/i }).click();
const cartButton = page.locator('button[routerlink="/dashboard/cart"]');
await expect(cartButton).toBeVisible();
await expect(cartButton.locator('label')).toHaveText('1');
await cartButton.click();
await expect(page).toHaveURL(/dashboard\/cart/);
const checkoutButton = page.getByRole('button', {name: 'Checkout'});
await expect(checkoutButton).toBeVisible();
await checkoutButton.click();
await expect(page).toHaveURL(/dashboard\/order/);
// Locate country field
const countryInput = page.getByPlaceholder('Select Country');

await expect(countryInput).toBeVisible();

// Clear existing value
await countryInput.fill('');

// Type character by character
await countryInput.pressSequentially('ind', { delay: 150 });

// Locate India inside the suggestion dropdown
// Select only India
const indiaOption = page
  .locator('button.ta-item')
  .filter({ hasText: /^\s*India\s*$/ });

await indiaOption.click();


// Verify selection
await expect(countryInput).toHaveValue('India');

// Verify selected country
await expect(countryInput).toHaveValue('India');
const placeOrderButton = page.locator('a.action__submit');

await expect(placeOrderButton).toBeVisible();
await expect(placeOrderButton).toBeEnabled();
await placeOrderButton.click();
await expect(page).toHaveURL(/dashboard\/thanks/);
await expect(page.getByText('Thankyou for the order.', { exact: true })).toBeVisible();
})
