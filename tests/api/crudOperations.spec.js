// tests/api/crudOperations.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

// Authenticated browser context helper
async function getAuthenticatedContext(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE_URL}/web/index.php/auth/login`);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);
  return { context, page };
}

test.describe('API — CRUD Operations via UI', () => {

  test('TC_API_006 — CREATE: Add new job title successfully', async ({ page, browser }) => {
    const { page: authPage } = await getAuthenticatedContext(browser);

    await authPage.goto(`${BASE_URL}/web/index.php/admin/viewJobTitleList`);
    await authPage.click('button:has-text("Add")');

    const timestamp = Date.now();
    await authPage.fill('input[name="jobTitle"]', `Test Engineer ${timestamp}`);
    await authPage.click('button[type="submit"]');

    await expect(authPage.locator('.oxd-toast-content')).toBeVisible({ timeout: 5000 });
  });

  test('TC_API_007 — READ: Employee list displays records', async ({ browser }) => {
    const { page: authPage } = await getAuthenticatedContext(browser);

    await authPage.goto(`${BASE_URL}/web/index.php/pim/viewEmployeeList`);
    await expect(authPage.locator('.oxd-table-header')).toBeVisible();
    await expect(authPage.locator('.oxd-table-row').first()).toBeVisible();
  });

  test('TC_API_008 — READ: Single employee profile is accessible', async ({ browser }) => {
    const { page: authPage } = await getAuthenticatedContext(browser);

    await authPage.goto(`${BASE_URL}/web/index.php/pim/viewEmployeeList`);
    await authPage.waitForSelector('.oxd-table-row', { timeout: 5000 });

    // Click first employee's edit
    const editBtn = authPage.locator('.oxd-table-row .oxd-icon-button').first();
    await editBtn.click();

    await expect(authPage).toHaveURL(/viewPersonalDetails/);
  });

  test('TC_API_009 — READ: Admin user list is not empty', async ({ browser }) => {
    const { page: authPage } = await getAuthenticatedContext(browser);

    await authPage.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);
    await authPage.waitForSelector('.oxd-table-row');

    const rows = authPage.locator('.oxd-table-row');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC_API_010 — DELETE: Cancel delete operation keeps record', async ({ browser }) => {
    const { page: authPage } = await getAuthenticatedContext(browser);

    await authPage.goto(`${BASE_URL}/web/index.php/admin/viewSystemUsers`);
    await authPage.waitForSelector('.oxd-table-row',{ timeout: 10000 });

    // Count before
    const beforeCount = await authPage.locator('.oxd-table-row').count();

    // Click delete on first item then cancel
    const deleteBtn = authPage.locator('.oxd-table-row .oxd-icon-button:last-child').first();
    await deleteBtn.click();

    // Cancel if confirmation dialog appears
    const cancelBtn = authPage.locator('button:has-text("No, Cancel")');
    if (await cancelBtn.isVisible()) {
      await cancelBtn.click();
    }

    // Count should be the same
    const afterCount = await authPage.locator('.oxd-table-row').count();
    expect(afterCount).toBe(beforeCount);
  });

});
