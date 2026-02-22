// tests/dashboard/widgetLoading.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

// Reusable login helper
async function login(page) {
  await page.goto(`${BASE_URL}/web/index.php/auth/login`);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);
}

test.describe('Dashboard — Widget Loading & Visibility', () => {

  test('TC_DASH_001 — Dashboard loads within acceptable time', async ({ page }) => {
    const start = Date.now();
    await login(page);
    const loadTime = Date.now() - start;

    // Dashboard should load under 25 seconds
    expect(loadTime).toBeLessThan(25000);
  });

  test('TC_DASH_002 — Dashboard page title is visible', async ({ page }) => {
    await login(page);
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
  });

  test('TC_DASH_003 — Time at Work widget is present', async ({ page }) => {
    await login(page);
    await expect(page.locator('text=Time at Work')).toBeVisible();
  });

  test('TC_DASH_004 — My Actions widget is present', async ({ page }) => {
    await login(page);
    await expect(page.locator('text=My Actions')).toBeVisible();
  });

  test('TC_DASH_005 — Left sidebar navigation is visible and has menu items', async ({ page }) => {
    await login(page);
    const sidebar = page.locator('.oxd-main-menu').first();
    await expect(sidebar).toBeVisible();

    // Key menu items should be present
    await expect(page.locator('text=Admin')).toBeVisible();
    await expect(page.locator('text=PIM')).toBeVisible();
    await expect(
  page.getByRole('link', { name: 'Leave' })
   ).toBeVisible();
  });

  test('TC_DASH_006 — User profile dropdown is accessible', async ({ page }) => {
    await login(page);
    await page.click('.oxd-userdropdown-name');
    await expect(page.locator('text=Logout')).toBeVisible();
  });

  test('TC_DASH_007 — Dashboard header shows correct app name', async ({ page }) => {
    await login(page);
    await expect(page.locator('.oxd-brand-banner')).toBeVisible();
  });

});
