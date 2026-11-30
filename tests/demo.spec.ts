
import { test } from '@playwright/test';

test('Login Test', async() => {
  console.log('Login test executed');
});


test.skip('Search Test', async() => {
  console.log('Search test executed');
});

test.fail('Payment Test', async() => {
  console.log('Payment test executed');
});

test.fixme('Order History Test', async() => {
  console.log('Order history executed');
});

test('Report Generation Test', async() => {
  console.log('Report generation executed');
  test.slow();
});




