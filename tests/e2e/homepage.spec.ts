import { expect, test } from '@playwright/test';

test('homepage repond 200 et charge', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBeLessThan(400);
  await expect(page).toHaveTitle(/./);
});
