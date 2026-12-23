import { Page } from '@playwright/test';

export async function preparer(page: Page) {
  await page.route(/googlesyndication|doubleclick|adservice/, r => r.abort());
  const consent = page.getByRole('button', { name: 'Consent', exact: true });
  await page.addLocatorHandler(consent, async () => { await consent.click(); });
}
