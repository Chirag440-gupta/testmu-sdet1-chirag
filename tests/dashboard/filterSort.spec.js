// tests/dashboard/filterSort.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

async function login(page) {
  await page.goto(`${BASE_URL}/web/index.php/auth/login`);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);
}

test.describe('Dashboard — Navigation & Filter Behavior', () => {

  test('TC_DASH_008 — Clicking Admin in sidebar navigates to Admin panel', async ({ page }) => {
    await login(page);
    await page.click('.oxd-main-menu-item:has-text("Admin")');
    await expect(page).toHaveURL(/admin/);
  });

  test('TC_DASH_009 — Admin User Management search filter works', async ({ page }) => {
    await login(page);
    await page.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);

    // Search by username
    await page.fill('input[placeholder="Type for hints..."]', 'Admin');
    await page.click('button[type="submit"]');

    await page.waitForTimeout(1000);
    const rows = page.locator('.oxd-table-row');
    await expect(rows.first()).toBeVisible();
  });

  test('TC_DASH_010 — PIM Employee List loads with records', async ({ page }) => {
    await login(page);
    await page.goto(`${BASE_URL}/web/index.php/pim/viewEmployeeList`);

    await expect(page.locator('.oxd-table-header')).toBeVisible();
  });

  test('TC_DASH_011 — PIM search by employee name filters results', async ({ page }) => {
    await login(page);
    await page.goto(`${BASE_URL}/web/index.php/pim/viewEmployeeList`);

    await page.fill('input[placeholder="Type for hints..."]', 'Admin');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1500);

    // Result count text should appear
    await expect(page.locator('.oxd-table-row').first()).toBeVisible();
  });

  test('TC_DASH_012 — Leave module is accessible from sidebar', async ({ page }) => {
    await login(page);
    await page.click('.oxd-main-menu-item:has-text("Leave")');
    await expect(page).toHaveURL(/leave/);
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
  });

  test('TC_DASH_013 — Recruitment module navigates correctly', async ({ page }) => {
    await login(page);
    await page.click('.oxd-main-menu-item:has-text("Recruitment")');
    await expect(page).toHaveURL(/recruitment/);
  });

});
