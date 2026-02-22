# prompts.md — Raw Prompts Used for Test Generation

> These are the exact prompts used, exactly as written. No cleanup done.
> Tool: Claude (Anthropic) — claude.ai

---

## SYSTEM ROLE CONDITIONING PROMPT

aa cloude just think that you are a senior sdet in ai and you have to make it for the company in just 5 hours and the acceptance of this that us make all of is 90%+ and accuracy is 100% so thats why the work for the company is got excellent now your time starts and rember that you have to do every single peace of work for basic to advance their you dont have another chance

---

**Purpose:**
Used as initial role-conditioning prompt to improve response depth, urgency, and ownership before generating module-specific prompts.

---

## MODULE 1: LOGIN

### Prompt 1.1 (First Attempt — Too Vague)

```
write test cases for login page
```

**What didn't work:**
The output was extremely generic — just 3 test cases with no structure, no Gherkin format, no edge cases. Covered only happy path. Did not include session, brute force, or forgot password at all. Useless for a real QA assignment.

**What I changed:**
Added role context, specific module requirements, output format, and all exact scenarios required by the assignment brief.

---

### Prompt 1.2 (Final Prompt — Used for actual test generation)

```
You are a senior QA automation engineer working on a web-based HR management platform called OrangeHRM (https://opensource-demo.orangehrmlive.com). 

Generate comprehensive test cases for the LOGIN MODULE covering ALL of the following scenarios:
1. Valid login with correct credentials (Admin/admin123)
2. Invalid login - wrong password
3. Invalid login - wrong username  
4. Invalid login - both fields empty
5. Invalid login - only username empty
6. Invalid login - only password empty
7. SQL injection attempt in login fields
8. Forgot password flow - link visibility
9. Forgot password flow - navigation to reset page
10. Forgot password - successful submission
11. Forgot password - empty username validation
12. Forgot password - cancel button behavior
13. Session: logout clears session
14. Session: back button after logout
15. Session: direct URL access without login
16. Brute force: 3 failed attempts
17. Brute force: 5 failed attempts triggers lockout
18. Brute force: valid login works after 2 failed attempts

For each test case provide:
- Test Case ID (TC_LOGIN_XXX)
- Test scenario title
- Given/When/Then steps in Gherkin format
- Expected result

Use OrangeHRM selectors where possible:
- Username: input[name="username"]
- Password: input[name="password"]  
- Submit: button[type="submit"]
- Error message: .oxd-alert-content-text
- Validation: .oxd-input-field-error-message

Output format: Gherkin .feature file
```

**What didn't work first time with this prompt:**
The first run gave good test cases but forgot to include the OrangeHRM-specific selectors in the spec files. I added the selectors section to the prompt and re-ran — much better output that was directly usable.

---

## MODULE 2: DASHBOARD

### Prompt 2.1 (First Attempt)

```
generate dashboard test cases for orangehrm
```

**What didn't work:**
Zero context. Got 4 generic test cases. No widgets, no permissions, no filter behavior. Completely missed the assignment requirements.

**What I changed:**
Specified the exact OrangeHRM dashboard URL, listed exact widgets visible, and specified all 5 categories from the assignment brief.

---

### Prompt 2.2 (Final Prompt — Used for actual test generation)

```
You are a senior SDET working on OrangeHRM demo (https://opensource-demo.orangehrmlive.com).
Login credentials: Admin / admin123

Generate test cases for the DASHBOARD MODULE covering these 5 categories:

1. WIDGET LOADING: Time at Work widget, My Actions widget, loading time under 8 seconds
2. DATA ACCURACY: User name displayed correctly, dashboard content matches logged in user
3. FILTER/SORT BEHAVIOR: Sidebar navigation, Admin User Management search, PIM employee search
4. RESPONSIVE LAYOUT: Sidebar visible, topbar visible, main content area renders
5. PERMISSION-BASED VISIBILITY: Admin sees Admin menu, unauthenticated redirect to login, access denied for unauthorized pages

Key OrangeHRM selectors:
- Sidebar: .oxd-main-menu
- Menu items: .oxd-main-menu-item
- Top bar: .oxd-topbar-header-title
- User dropdown: .oxd-userdropdown-name
- Table: .oxd-table-row
- Search button: button[type="submit"]

Generate 20 test cases in Gherkin format with test IDs TC_DASH_001 through TC_DASH_020.
Include Background section with login steps.
```

**What didn't work first time:**
The first run with this prompt placed the Background steps incorrectly — it put login steps in every single scenario instead of using Gherkin Background. Also missed the permission tests for unauthenticated users. Fixed by specifying "Include Background section with login steps" and adding the unauthenticated scenario explicitly.

---

## MODULE 3: REST API

### Prompt 3.1 (First Attempt)

```
write api tests for orangehrm rest api
```

**What didn't work:**
Asked for fake API endpoints that don't exist in OrangeHRM. Generated tests for endpoints like `/api/users` that return 404. Completely wrong.

**What I changed:**
Specified that OrangeHRM uses web UI + limited REST API, and that Playwright's `request` context should be used for HTTP-level testing. Also specified the actual available endpoints.

---

### Prompt 3.2 (Final Prompt — Used for actual test generation)

```
You are a senior QA engineer testing OrangeHRM (https://opensource-demo.orangehrmlive.com).

OrangeHRM has limited public REST API endpoints. Use Playwright's built-in `request` fixture for HTTP testing.

Generate API test cases covering:

1. AUTH TOKEN VALIDATION:
   - Login endpoint POST returns 200/302 for valid credentials
   - Employee list requires auth (returns 401/403 without token)
   - Invalid Bearer token rejected
   - Base URL is reachable

2. CRUD OPERATIONS (via browser/UI automation where direct API not available):
   - CREATE: Add new job title
   - READ: Employee list has records
   - READ: Single employee profile accessible
   - UPDATE: Edit employee name
   - DELETE: Cancel delete keeps record count

3. ERROR HANDLING (4xx/5xx):
   - Non-existent endpoint returns 404 not 500
   - Wrong HTTP method returns 405
   - Response body should NOT contain stack traces or "Fatal error"
   - Invalid ID returns 404 not 500
   - Response time under 5000ms

4. RATE LIMITING:
   - 5 concurrent requests don't crash server (no 500s)
   - Sequential requests remain stable

5. SCHEMA VALIDATION:
   - Content-Type header present
   - Response body has minimum length
   - HTTPS enforced

Use Playwright `request` context. Real OrangeHRM endpoints:
- Login page: GET /web/index.php/auth/login
- API: GET /web/index.php/api/v2/pim/employees (requires auth)
- API: GET /web/index.php/api/v2/leave/holidays (requires auth)

Generate 25 test cases in Playwright spec.js format with IDs TC_API_001 through TC_API_025.
```

**What didn't work first time:**
First run assumed a standard REST API with JWT tokens. OrangeHRM uses session-based auth, not Bearer tokens for most endpoints. Changed the prompt to clarify this and to use `request` context instead of axios/fetch with fake tokens.

---

## TASK 3: LLM Integration Prompt

### Prompt used to generate failureExplainer.js

```
You are a Node.js developer building an AI-powered test automation framework.

I need a Playwright test failure explainer using OpenAI API. When a test fails:
1. Capture the error message, page HTML, and URL
2. Send these to OpenAI GPT-3.5-turbo  
3. Get back a structured JSON response with:
   - explanation: plain English what broke (2-3 sentences)
   - rootCause: the most likely root cause
   - suggestedFix: specific actionable fix
   - severity: CRITICAL/HIGH/MEDIUM/LOW
   - confidence: percentage

Requirements:
- Use openai npm package v4+
- ES modules (import/export)
- Temperature 0.3 for consistency
- Save report to reports/llm-failure-analysis.json
- Include a runDemo() function with a realistic mock failure
- Add a comment explaining WHY Option A was chosen over Option B

Generate the complete failureExplainer.js file.
```

**What didn't work first time:**
The first output used the old OpenAI v3 API syntax (`openai.createChatCompletion`). Updated the prompt to specify "openai npm package v4+" which uses the new `openai.chat.completions.create` syntax. Second run was correct.
