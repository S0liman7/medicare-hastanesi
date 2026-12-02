import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end and accessibility tests. Uses the locally installed Google Chrome
 * (channel "chrome"), so no browser download is needed. Runs the real API on
 * :4000 and the production build (vite preview, which proxies /api) on :4173,
 * both bound to localhost only.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 2,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: [
    {
      command: 'pnpm --filter @medicare/server start',
      url: 'http://localhost:4000/api/v1/health',
      reuseExistingServer: true,
      timeout: 60_000,
      env: { LOG_LEVEL: 'warn' },
    },
    {
      command: 'pnpm build && pnpm preview',
      url: 'http://localhost:4173',
      reuseExistingServer: true,
      timeout: 180_000,
    },
  ],
});
