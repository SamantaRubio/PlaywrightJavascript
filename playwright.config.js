// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables from .env before the config is evaluated.
dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://www.demoblaze.com';

export default defineConfig({
  testDir: './tests',
  // Run a global setup that guarantees the test user exists before any test.
  globalSetup: './global-setup.js',

  // Fail the build on CI if test.only was committed by accident.
  forbidOnly: !!process.env.CI,
  // Retry flaky tests on CI; keep local runs deterministic.
  retries: process.env.CI ? 2 : 0,
  // Demoblaze is a shared public sandbox — keep concurrency modest to avoid noise.
  workers: process.env.CI ? 2 : undefined,
  fullyParallel: true,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: BASE_URL,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  expect: {
    timeout: 10_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
