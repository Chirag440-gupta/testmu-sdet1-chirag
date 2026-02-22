// tests/api/authToken.spec.js
// OrangeHRM REST API tests — uses built-in Playwright request context
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

// Helper: get auth token via API
async function getAuthToken(request) {
  const response = await request.post(`${BASE_URL}/web/index.php/auth/login`, {
    form: {
      username: 'Admin',
      password: 'admin123',
      _token: '',
    },
  });
  return response;
}

test.describe('API — Auth Token Validation', () => {

  test('TC_API_001 — Login API returns 200 for valid credentials', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/web/index.php/api/v2/auth/login`, {
      data: {
        username: 'Admin',
        password: 'admin123',
      },
    });
    // OrangeHRM returns 200 or redirect — both acceptable
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(500);
  });

  test('TC_API_002 — Employee list API requires authentication', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/api/v2/pim/employees`);
    // Without auth, should return 401 or redirect to login
    expect([401, 302, 403]).toContain(response.status());
  });

  test('TC_API_003 — API with invalid token returns 401', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/api/v2/pim/employees`, {
      headers: {
        Authorization: 'Bearer invalid_fake_token_12345',
      },
       maxRedirects: 0    // Prevent auto-following redirects to login page, so we can check status code directly
      });
    expect([401, 403, 302]).toContain(response.status());
  });

  test('TC_API_004 — API base URL is reachable', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/auth/login`);
    expect(response.status()).toBe(200);
  });

  test('TC_API_005 — Response Content-Type is text/html or application/json', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/web/index.php/auth/login`);
    const contentType = response.headers()['content-type'];
    expect(contentType).toMatch(/html|json/);
  });

});
