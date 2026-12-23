import { test, expect } from '@playwright/test';
import { preparer } from './setup';

const user = { name: 'QA Test', email: `qa_${Date.now()}@example.com`, password: 'Test1234!' };

test.afterEach(async ({ request }) => {
  await request.delete('/api/deleteAccount', {
    form: { email: user.email, password: user.password },
  });
});

test('un nouvel utilisateur peut s’inscrire', async ({ page }) => {
  await preparer(page);
  await page.goto('/login');
  await page.getByTestId('signup-name').fill(user.name);
  await page.getByTestId('signup-email').fill(user.email);
  await page.getByTestId('signup-button').click();

  await page.getByTestId('password').fill(user.password);
  await page.getByTestId('first_name').fill('QA');
  await page.getByTestId('last_name').fill('Test');
  await page.getByTestId('address').fill('1 rue des Tests');
  await page.getByTestId('state').fill('Tunis');
  await page.getByTestId('city').fill('Tunis');
  await page.getByTestId('zipcode').fill('1000');
  await page.getByTestId('mobile_number').fill('20000000');
  await page.getByTestId('create-account').click();

  await expect(page.getByTestId('account-created')).toBeVisible();
  await page.getByTestId('continue-button').click();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();
});
