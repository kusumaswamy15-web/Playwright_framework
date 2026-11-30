// import{test } from '@playwright/test';
// test('Fixture Test', async({page}) => {
//     await page.goto('https://google.com');
//     console.log('Fixture test executed');

// });
    
import {test} from '@playwright/test';
test('Fixture Test', async({context}) => {
    const page = await context.newPage();
    await page.goto('https://google.com');
    console.log('Fixture test executed');
});
