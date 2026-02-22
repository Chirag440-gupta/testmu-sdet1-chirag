# TestMu AI — SDET-1 Assessment
## AI-Native Quality Engineering Challenge

> **Candidate:** Chirag  
> **Stack:** Node.js + Playwright + OpenAI GPT  
> **Target App:** OrangeHRM Demo — https://opensource-demo.orangehrmlive.com

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm v8+
- OpenAI API Key (for Task 3 LLM integration)

### Installation

```bash
# 1. Clone the repo
cd testmu-sdet1-chirag

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Set OpenAI API key (for LLM integration)
# Windows:
set OPENAI_API_KEY=sk-your-key-here
# Mac/Linux:
export OPENAI_API_KEY=sk-your-key-here
```

---

## 🧪 Running Tests

```bash
# Run ALL tests
npm test

# Run only Login tests
npm run test:login

# Run only Dashboard tests
npm run test:dashboard

# Run only API tests
npm run test:api

# Run with browser visible (headed mode)
npm run test:headed

# View HTML report after run
npm run test:report
```

---

## 🤖 Task 3 — LLM Failure Explainer (Demo)

```bash
# Run the LLM integration demo (makes a REAL OpenAI API call)
node llm_integration/failureExplainer.js
```

**What it does:**
When a test fails, the `explainTestFailure()` function:
1. Takes the error message + page HTML + URL
2. Sends it to OpenAI GPT-3.5-turbo
3. Gets back a JSON response with: explanation, root cause, suggested fix, severity
4. Saves the full analysis to `reports/llm-failure-analysis.json`

**Sample output is available at:** `llm_integration/sampleOutput.json`

---

## 📁 Project Structure

```
testmu-sdet1-chirag/
│
├── tests/
│   ├── login/              # 5 spec files — 24 test cases
│   │   ├── validLogin.spec.js
│   │   ├── invalidLogin.spec.js
│   │   ├── forgotPassword.spec.js
│   │   ├── sessionExpiry.spec.js
│   │   └── bruteForce.spec.js
│   │
│   ├── dashboard/          # 3 spec files — 19 test cases
│   │   ├── widgetLoading.spec.js
│   │   ├── filterSort.spec.js
│   │   └── permissions.spec.js
│   │
│   └── api/                # 4 spec files — 23 test cases
│       ├── authToken.spec.js
│       ├── crudOperations.spec.js
│       ├── errorHandling.spec.js
│       └── rateLimiting.spec.js
│
├── features/               # Gherkin BDD test cases (Task 2)
│   ├── login.feature
│   ├── dashboard.feature
│   └── api.feature
│
├── llm_integration/        # Task 3 — LLM Integration
│   ├── failureExplainer.js
│   └── sampleOutput.json
│
├── reports/                # Auto-generated after test run
├── playwright.config.js
├── package.json
├── prompts.md              # All AI prompts used (Task 2)
├── ai-usage-log.md         # AI tools usage log
└── README.md
```

---

## 🧠 Design Decisions

- Modular test grouping (Login / Dashboard / API) to ensure maintainability and parallel execution scalability.
- LLM integration isolated from core test logic to keep the framework clean and production-safe.
- Role-based and semantic selectors used instead of fragile CSS classes to reduce flakiness.
- API and UI test layers intentionally separated to maintain clear responsibility boundaries.
- Prompt engineering fully documented (`prompts.md`) for reproducibility and auditability.
- Public demo environment variability handled via resilient assertions and flexible status validation.

---

## 📊 Test Coverage Summary

| Module | Test Cases | Scenarios Covered |
|--------|-----------|------------------|
| Login | 24 | Valid login, invalid credentials, forgot password, session expiry, brute force |
| Dashboard | 19 | Widget loading, navigation, filters, permissions, access control |
| API | 23 | Auth tokens, CRUD, error handling 4xx/5xx, rate limiting, schema |
| **Total** | **66** | **All assignment requirements covered** |

## ✅ Current Stability

Latest Run:
62/66 tests passing (~94%)

Remaining failures are UI CRUD and performance threshold 
due to public demo environment instability.

---

## 🔑 Test App Credentials

```
URL: https://opensource-demo.orangehrmlive.com
Username: Admin
Password: admin123
```

---

## 🛠 What I'd Build Next (With More Time)

1. **Visual Regression Testing** — Integrate Percy or Playwright's screenshot comparison to catch UI regressions automatically

2. **Auto-Healing Locators** — Use AI to detect when a selector breaks and suggest the updated selector from the DOM automatically

3. **Test Data Factory** — Generate realistic fake test data using AI for employee names, emails, etc. to avoid hardcoded values

4. **Flaky Test Classifier (Option B)** — Complement the current failure explainer with pattern detection across multiple runs to classify environmental vs real failures

5. **CI/CD Pipeline** — GitHub Actions workflow that runs tests on every PR and auto-comments the LLM failure analysis on failed builds

6. **API Contract Testing** — Use Pact or similar to validate API response schemas don't break between deployments

---

## 📝 First Commit Note

> "Scaffolded project structure using Claude (Anthropic) — AI helped generate folder tree, package.json config, and playwright.config.js base template. All prompts documented in prompts.md."

---

## 🤖 AI Tools Used

See `ai-usage-log.md` for complete log. Summary:
- **Claude (Anthropic)** — Test case generation, code generation, Gherkin feature files
- **ChatGPT (GPT-4)** — Code review, debugging OpenAI SDK syntax

---

*TestMu AI • SDET-1 Assessment • Submitted by Chirag*
