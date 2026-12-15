import 'dotenv/config'
import { defineConfig } from '@playwright/test';
const environments = {
  qa : 'https://rahulshettyacademy.com',
  staging: 'https://your-staging-url.com',
  production: 'https://your-production-url.com',
} as const

const selectedEnvironment = (process.env.TEST_ENVIRONMENT || 'qa') as keyof typeof environments;

export default defineConfig({

  // Location of all test files
  testDir: './tests',

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  // retries: process.env.CI ? 2 : 0,
  retries : 2,

  // Use one worker in CI, default locally
  workers: process.env.CI ? 1 : undefined,

  // Test execution timeout
  timeout: 30_000,

  // Assertion timeout
  expect: {
    timeout: 15_000,
  },

  // Reporting configuration
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  // Shared settings for all tests
  use: {
    baseURL: environments[selectedEnvironment],

    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',
  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
      },
    },

    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
      },
    },

    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
      },
    },
  ],

  // Where test results will be stored
  outputDir: 'test-results',
});
