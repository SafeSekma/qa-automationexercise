import { test, expect } from '@playwright/test';

test('GET productsList retourne des produits', async ({ request }) => {
  const body = await (await request.get('/api/productsList')).json();
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0]).toEqual(
    expect.objectContaining({ id: expect.any(Number), name: expect.any(String) }),
  );
});

test('POST searchProduct sans paramètre est refusé', async ({ request }) => {
  const body = await (await request.post('/api/searchProduct')).json();
  expect(body.responseCode).toBe(400);
  expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
});
