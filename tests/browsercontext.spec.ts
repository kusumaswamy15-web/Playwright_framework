import { test, chromium } from '@playwright/test';
test('1 browser with 3 contexts and 3 pages', async () => {
  const browser = await chromium.launch();
  
  const context1 = await browser.newContext();
  const page1 = await context1.newPage();
  await page1.goto('https://www.google.com');
  
  const context2 = await browser.newContext();
  const page2 = await context2.newPage();
  await page2.goto('https://www.amazon.in');
  
  const context3 = await browser.newContext();
  const page3 = await context3.newPage();
  await page3.goto('https://www.flipkart.com');
  
});