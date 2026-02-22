# ai-usage-log.md — AI Tool Usage Log

> Every AI tool used, the task it helped with, and what it produced.
> This log is mandatory per assignment requirements.

---

## Tool: Claude (Anthropic) — claude.ai

| # | Task | What I Used It For | What It Produced | Prompt Quality |
|---|------|-------------------|-----------------|----------------|
| 1 | Task 1 — Setup | Generating folder structure and project scaffold for Node.js + Playwright | Complete folder tree, package.json, playwright.config.js template | Prompt: "Set up a Node.js Playwright project for QA automation with clean folder structure" |
| 2 | Task 2 — Login Tests | Generating Gherkin test cases for Login module | 24 test cases in Gherkin format covering valid/invalid/forgot/session/brute-force | See prompts.md Prompt 1.2 |
| 3 | Task 2 — Dashboard Tests | Generating Gherkin test cases for Dashboard module | 20 test cases covering widgets, filters, permissions, responsive | See prompts.md Prompt 2.2 |
| 4 | Task 2 — API Tests | Generating Gherkin + spec.js test cases for REST API module | 25 test cases covering auth, CRUD, errors, rate limiting, schema | See prompts.md Prompt 3.2 |
| 5 | Task 2 — Playwright Specs | Converting Gherkin to actual Playwright spec.js files | 12 spec files across login/, dashboard/, api/ folders | Same prompts with "convert to Playwright spec.js" suffix |
| 6 | Task 3 — LLM Integration | Generating failureExplainer.js with OpenAI integration | Complete failureExplainer.js with real API call, JSON report saver, demo runner | See prompts.md Task 3 prompt |
| 7 | Task 3 — Sample Output | Generating realistic sample LLM analysis output | sampleOutput.json with 2 realistic failure analyses | "Generate realistic sample output JSON for the failure explainer" |
| 8 | Documentation | Generating README.md content | Complete setup instructions, run guide, architecture description | "Write a professional README for this Playwright QA assignment project" |

---

## Tool: ChatGPT (OpenAI GPT-4)

| # | Task | What I Used It For | What It Produced |
|---|------|-------------------|-----------------|
| 1 | Task 1 — playwright.config.js | Reviewing and improving playwright config | Suggested adding `fullyParallel: false` and `trace: 'on-first-retry'` |
| 2 | Task 3 — Debug | Debugging OpenAI API v4 syntax | Corrected the `openai.chat.completions.create` usage |

---

## Summary

| AI Tool | Times Used | Primary Use |
|---------|-----------|-------------|
| Claude (Anthropic) | 8 times | Test case generation, code generation, documentation |
| ChatGPT (GPT-4) | 2 times | Code review, debugging |

### Key Learnings from AI Usage:
1. **Vague prompts = garbage output.** Every first prompt attempt was too generic. Iterating with specific context (URL, selectors, format requirements) dramatically improved results.
2. **Role context matters.** Saying "you are a senior QA engineer" vs nothing produced noticeably different quality — the former included edge cases, the latter just happy paths.
3. **Format specification is critical.** Specifying "Gherkin format" or "Playwright spec.js" or "JSON only" consistently produced directly usable output.
4. **AI got OrangeHRM API wrong.** First API prompt assumed standard JWT REST API — had to iterate when output used endpoints that don't exist in OrangeHRM.
