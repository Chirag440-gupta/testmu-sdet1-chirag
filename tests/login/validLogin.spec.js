// tests/login/validLogin.spec.js
// Generated with AI assistance (Claude) — prompt documented in prompts.md

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';
const VALID_USER = 'Admin';
const VALID_PASS = 'admin123';

test.describe('Login — Valid Credentials', () => {

  test('TC_LOGIN_001 — Valid login with correct username and password', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);

    // Assert login page loaded
    await expect(page.locator('.orangehrm-login-title')).toBeVisible();

    await page.fill('input[name="username"]', VALID_USER);
    await page.fill('input[name="password"]', VALID_PASS);
    await page.click('button[type="submit"]');

    // Should redirect to dashboard
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
  });

  test('TC_LOGIN_002 — Login page title and UI elements are visible', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);

    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator('.orangehrm-login-logo')).toBeVisible();
  });

  test('TC_LOGIN_003 — Username field accepts valid input', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.fill('input[name="username"]', VALID_USER);
    const value = await page.inputValue('input[name="username"]');
    expect(value).toBe(VALID_USER);
  });

  test('TC_LOGIN_004 — Password field masks input', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    const pwdType = await page.getAttribute('input[name="password"]', 'type');
    expect(pwdType).toBe('password');
  });

  test('TC_LOGIN_005 — Successful login shows user info in navbar', async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.fill('input[name="username"]', VALID_USER);
    await page.fill('input[name="password"]', VALID_PASS);
    await page.click('button[type="submit"]');
    await page.waitForURL(/dashboard/);

    // User profile must appear in top bar
    await expect(page.locator('.oxd-userdropdown-name')).toBeVisible();
  });

});
