import { test, expect } from '@playwright/test';
import { preparer } from './setup';

test('un produit recherché peut être ajouté au panier', async ({ page }) => {
  await preparer(page);
  await page.goto('/products');
  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();

  await page.locator('.productinfo .add-to-cart').first().click();
  await page.getByRole('link', { name: 'View Cart' }).click();

  const ligne = page.locator('tr[id^="product-"]');
  await expect(ligne).toHaveCount(1);
  await expect(ligne.locator('.cart_description h4')).toHaveText('Blue Top');
  await expect(ligne.locator('.cart_price')).toContainText('Rs. 500');
  await expect(ligne.locator('.cart_quantity')).toHaveText('1');
});
