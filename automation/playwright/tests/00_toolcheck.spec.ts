import { test, expect } from '@playwright/test';

// Proves the runner can drive the installed Chrome. No network, no sign-in.
test('toolcheck: Chrome launches and renders a page', async ({ page, browserName }) => {
  await page.setContent('<h1 id="t">ok</h1>');
  await expect(page.locator('#t')).toHaveText('ok');
  expect(browserName).toBe('chromium');
});
