// tests/login/sessionExpiry.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('Login — Session & Logout Behavior', () => {

  test('TC_LOGIN_018 — Logout clears session and redirects to login', async ({ page }) => {
    // Login first
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/dashboard/);

    // Logout
    await page.click('.oxd-userdropdown-name');
    await page.click('text=Logout');

    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_LOGIN_019 — After logout, back button does not restore session', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/dashboard/);

    // Logout
    await page.click('.oxd-userdropdown-name');
    await page.click('text=Logout');
    await page.waitForURL(/auth\/login/);

    // Press back
    await page.goBack();

    // Should not be on dashboard — session invalidated
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_LOGIN_020 — Accessing dashboard URL without login redirects to login', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/dashboard/index`);
    // Should redirect to login page
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_LOGIN_021 — Accessing admin panel URL without login redirects to login', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);
    await expect(page).toHaveURL(/auth\/login/);
  });

});
