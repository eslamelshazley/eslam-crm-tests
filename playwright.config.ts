import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/* .env is read here so nobody needs an extra dependency. The file itself is gitignored. */
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    if (process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const BASE_URL = process.env.E2E_BASE_URL || 'https://eslam-crm.vercel.app';

export default defineConfig({
  /* Any spec anywhere under e2e/ runs, in whatever folder it was dropped. */
  testDir: './',
  testMatch: '**/*.spec.ts',
  testIgnore: ['**/node_modules/**', '**/e2e-report/**', '**/test-results/**', '**/playwright-report/**'],
  outputDir: './e2e-report/artifacts',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  /* The tests sign in as one shared QA account, so they run one at a time by default. */
  workers: Number(process.env.E2E_WORKERS || 1),
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'e2e-report/html', open: 'never' }],
    ['json', { outputFile: 'e2e-report/results.json' }],
  ],
  use: {
    baseURL: BASE_URL,
    headless: !process.env.E2E_HEADED,
    viewport: { width: 1400, height: 950 },
    locale: 'ar-EG',
    timezoneId: 'Africa/Cairo',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
