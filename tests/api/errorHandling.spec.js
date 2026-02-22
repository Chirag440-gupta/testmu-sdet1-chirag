// tests/api/errorHandling.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('API — Error Handling (4xx / 5xx)', () => {

  test('TC_API_011 — 404: Non-existent page returns 404 or redirect', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/nonexistent/fakepage`);
    expect([404, 302, 200]).toContain(response.status());
    // If 200 — it should be a login/error page not actual content
  });

  test('TC_API_012 — 404: Non-existent API endpoint returns error', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/api/v2/fake/endpoint/9999`);
    expect([404, 401, 403, 405]).toContain(response.status());
  });

  test('TC_API_013 — 405: Wrong HTTP method on login endpoint', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/web/index.php/auth/login`);
    expect([405, 302, 404, 200]).toContain(response.status());
  });

  test('TC_API_014 — Response headers are present', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/auth/login`);
    const headers = response.headers();
    expect(headers['content-type']).toBeDefined();
  });

  test('TC_API_015 — Server does not expose internal stack trace on error', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/api/v2/fake/resource`);
    const body = await response.text();

    // Should NOT expose PHP errors or stack traces
    expect(body).not.toContain('Fatal error');
    expect(body).not.toContain('Stack trace');
    expect(body).not.toContain('Traceback');
  });

  test('TC_API_016 — GET employee with invalid ID handles gracefully', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/api/v2/pim/employees/99999999`);
    // Should be 401 (no auth) or 404 (not found), not 500
    expect(response.status()).not.toBe(500);
    expect([401, 403, 404, 302]).toContain(response.status());
  });

  test('TC_API_017 — API response time under 5 seconds', async ({ request }) => {
    const start = Date.now();
    await request.get(`${BASE_URL}/web/index.php/auth/login`);
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(5000);
  });

});
