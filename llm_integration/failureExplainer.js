// llm_integration/failureExplainer.js
//
// WHY OPTION A (Failure Explainer) over Option B (Flaky Test Classifier):
// Option A provides IMMEDIATE value to developers — when a test fails, they get
// an instant plain-English explanation AND a suggested fix attached to the report.
// This directly reduces the time engineers spend debugging failures.
// Option B is useful but requires a pattern of multiple runs to classify flakiness,
// making it harder to demo in a single assignment submission.
// Option A is also more universally applicable: every failure gets diagnosed, not just repeated ones.

import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

// Initialize OpenAI client
// Set your API key as environment variable: OPENAI_API_KEY=sk-...
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'YOUR_OPENAI_API_KEY_HERE',
});

/**
 * Sends test failure details to OpenAI GPT and returns
 * a plain-English explanation + suggested fix.
 *
 * @param {Object} failureDetails - Object with testName, errorMessage, pageHTML, url
 * @returns {Promise<Object>} - { explanation, suggestedFix, severity }
 */
export async function explainTestFailure(failureDetails) {
  const { testName, errorMessage, pageHTML, url, screenshotPath } = failureDetails;

  const prompt = `
You are a senior QA engineer and test automation expert.

A Playwright test has FAILED. Analyze the failure and provide:
1. A clear plain-English explanation of WHAT broke (2-3 sentences)
2. The most likely ROOT CAUSE
3. A specific suggested fix (code or action)
4. Severity level: CRITICAL | HIGH | MEDIUM | LOW

Here are the failure details:

TEST NAME: ${testName}
URL: ${url || 'Not captured'}
ERROR MESSAGE: ${errorMessage}
PAGE HTML SNAPSHOT (first 2000 chars): ${pageHTML ? pageHTML.substring(0, 2000) : 'Not captured'}

Respond in this exact JSON format:
{
  "explanation": "...",
  "rootCause": "...",
  "suggestedFix": "...",
  "severity": "HIGH",
  "confidence": "85%"
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a senior QA automation engineer. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 500,
      temperature: 0.3, // Low temperature for consistent, accurate analysis
    });

    const rawResponse = response.choices[0].message.content;

    // Parse JSON response
    let parsed;
    try {
      parsed = JSON.parse(rawResponse);
    } catch {
      parsed = {
        explanation: rawResponse,
        rootCause: 'Unable to parse structured response',
        suggestedFix: 'Review error message manually',
        severity: 'MEDIUM',
        confidence: 'N/A',
      };
    }

    return {
      ...parsed,
      testName,
      timestamp: new Date().toISOString(),
      url,
      originalError: errorMessage,
    };
  } catch (error) {
    console.error('OpenAI API call failed:', error.message);
    return {
      explanation: `LLM analysis unavailable: ${error.message}`,
      rootCause: 'OpenAI API error',
      suggestedFix: 'Check API key and network connection',
      severity: 'UNKNOWN',
      confidence: '0%',
      testName,
      timestamp: new Date().toISOString(),
      originalError: errorMessage,
    };
  }
}

/**
 * Saves the LLM analysis results to a JSON report file
 * @param {Array} analyses - Array of failure analysis objects
 */
export function saveLLMReport(analyses) {
  const reportPath = path.join('reports', 'llm-failure-analysis.json');

  // Ensure reports directory exists
  if (!fs.existsSync('reports')) {
    fs.mkdirSync('reports', { recursive: true });
  }

  const report = {
    generatedAt: new Date().toISOString(),
    totalFailuresAnalyzed: analyses.length,
    tool: 'OpenAI GPT-3.5-turbo',
    analyses,
  };

  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`\n📊 LLM Failure Analysis saved to: ${reportPath}`);
  return reportPath;
}

// ─── DEMO / STANDALONE RUN ────────────────────────────────────────────────────
// Run: node llm_integration/failureExplainer.js
// This demonstrates the LLM integration with a REAL API call

async function runDemo() {
  console.log('🤖 TestMu AI — LLM Failure Explainer Demo\n');
  console.log('Making REAL OpenAI API call...\n');

  // Simulated test failure (as would come from a real Playwright failure)
  const mockFailure = {
    testName: 'TC_LOGIN_001 — Valid login with correct username and password',
    errorMessage: `Error: expect(received).toHaveURL(expected)
Expected pattern: /dashboard/
Received string: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

at validLogin.spec.js:18:18`,
    url: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    pageHTML: `<div class="oxd-alert oxd-alert--error">
  <div class="oxd-alert-content-text">Invalid credentials</div>
</div>
<form class="oxd-form">
  <input name="username" value="Admin" />
  <input name="password" type="password" value="" />
  <button type="submit">Login</button>
</form>`,
  };

  console.log('📋 Test Failure Details:');
  console.log(`   Test: ${mockFailure.testName}`);
  console.log(`   Error: ${mockFailure.errorMessage.split('\n')[0]}\n`);

  const analysis = await explainTestFailure(mockFailure);

  console.log('🧠 LLM Analysis Result:');
  console.log(JSON.stringify(analysis, null, 2));

  const reportPath = saveLLMReport([analysis]);
  console.log(`\n✅ Report saved to: ${reportPath}`);
}

// Run demo if called directly
if (process.argv[1].includes('failureExplainer')) {
  runDemo();
}
