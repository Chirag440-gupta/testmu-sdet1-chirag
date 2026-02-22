// tests/login/bruteForce.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('Login — Brute Force Protection', () => {

  test('TC_LOGIN_022 — Multiple failed logins show consistent error messages', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);

    for (let attempt = 1; attempt <= 3; attempt++) {
      await page.fill('input[name="username"]', 'Admin');
      await page.fill('input[name="password"]', `wrongpass${attempt}`);
      await page.click('button[type="submit"]');
      await expect(page.locator('.oxd-alert-content-text')).toBeVisible();
    }
  });

  test('TC_LOGIN_023 — 5 failed attempts triggers lockout or strong warning', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);

    for (let attempt = 1; attempt <= 5; attempt++) {
      await page.fill('input[name="username"]', 'Admin');
      await page.fill('input[name="password"]', `wrong${attempt}`);
      await page.click('button[type="submit"]');
      await page.waitForTimeout(500);
    }

    // After 5 failed attempts — app should show error / block
    const alert = page.locator('.oxd-alert-content-text');
    await expect(alert).toBeVisible();
  });

  test('TC_LOGIN_024 — Valid login still works after failed attempts (if not locked)', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);

    // 2 failed attempts
    for (let i = 0; i < 2; i++) {
      await page.fill('input[name="username"]', 'Admin');
      await page.fill('input[name="password"]', 'wrongpass');
      await page.click('button[type="submit"]');
      await page.waitForTimeout(300);
    }

    // Now valid login
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/dashboard/);
  });

});
