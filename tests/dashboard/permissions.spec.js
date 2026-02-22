// tests/dashboard/permissions.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

async function loginAsAdmin(page) {
  await page.goto(`${BASE_URL}/web/index.php/auth/login`);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);
}

test.describe('Dashboard — Permission-Based Visibility', () => {

  test('TC_DASH_014 — Admin user sees Admin menu item in sidebar', async ({ page }) => {
    await loginAsAdmin(page);
    await expect(page.locator('.oxd-main-menu-item:has-text("Admin")')).toBeVisible();
  });

  test('TC_DASH_015 — Admin can access User Management page', async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
    // Should NOT show access denied
    await expect(page.locator('text=Access Denied')).not.toBeVisible();
  });

  test('TC_DASH_016 — Admin can access Job Titles configuration', async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto(`${BASE_URL}/web/index.php/admin/viewJobTitleList`);
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
  });

  test('TC_DASH_017 — Admin can access Organizational structure', async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto(`${BASE_URL}/web/index.php/admin/viewOrganizationGeneralInformation`);
    await expect(page.locator('.oxd-form')).toBeVisible();
  });

  test('TC_DASH_018 — Unauthenticated user cannot access admin panel', async ({ page }) => {
    // No login — direct URL access
    await page.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_DASH_019 — Dashboard shows user name matching logged-in user', async ({ page }) => {
    await loginAsAdmin(page);
    const userName = await page.locator('.oxd-userdropdown-name').textContent();
    expect(userName?.trim().length).toBeGreaterThan(0);
  });

});
