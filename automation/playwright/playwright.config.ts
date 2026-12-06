import { defineConfig } from '@playwright/test';

// Environments (rule: never silently switch; each project is one environment).
const QA_URL = 'https://qaweb360plus.360awareqa.com/';
const BLANK_URL = 'https://vublankv40.360awareqa.com/';

// Uses the installed Google Chrome (no browser download). Sign-in state lives in
// auth/*.json (cookies: gitignored, never printed or committed). Create it once
// with `npm run login -- qa` or `npm run login -- blank`.
export default defineConfig({
  testDir: './tests',
  outputDir: './results/artifacts',
  fullyParallel: false,
  workers: 1,
  retries: 1, // one re-run with trace; a pass on retry is reported as "flaky", not PASS
  timeout: 90_000,
  expect: { timeout: 25_000 },
  reporter: [
    ['list'],
    ['json', { outputFile: 'results/last-run.json' }],
  ],
  use: {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 900 },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'qa',
      metadata: { url: QA_URL },
      use: { baseURL: QA_URL, storageState: 'auth/qa.json' },
    },
    {
      name: 'blank',
      metadata: { url: BLANK_URL },
      use: { baseURL: BLANK_URL, storageState: 'auth/blank.json' },
    },
    {
      // No sign-in state: only checks that the runner and Chrome work.
      name: 'toolcheck',
      testMatch: /00_toolcheck\.spec\.ts/,
      use: { storageState: undefined },
    },
  ],
});
