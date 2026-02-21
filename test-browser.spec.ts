import { test, expect } from '@playwright/test';

test('browser works', async ({ page }) => {
  await page.goto('https://example.com');
  console.log('Title:', await page.title());
  expect(await page.title()).toContain('Example');
});
