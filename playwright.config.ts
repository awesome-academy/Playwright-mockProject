import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests', 
  timeout: 60 * 1000,
  
  projects: [
    {
      name: 'setup',
      testDir: './setup', 
      testMatch: /.*\.setup\.ts/, 
    },

    {
      name: 'chromium-tests',
      testMatch: /.*\.spec\.ts/, 
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'auth.json',
      },
      dependencies: ['setup'],
    },
  ],
});
