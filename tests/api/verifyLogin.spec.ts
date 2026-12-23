import { test, expect } from '@playwright/test';

test('POST verifyLogin avec des identifiants inconnus', async ({ request }) => {
  const response = await request.post('/api/verifyLogin', {
    form: {
      email: `qa_inconnu_${Date.now()}@example.com`,
      password: 'WrongPassword123!',
    },
  });

  const body = await response.json();

  expect(body.responseCode).toBe(404);
  expect(body.message).toBe('User not found!');
});
