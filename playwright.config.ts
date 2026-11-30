import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4331' },
  webServer: {
    command: 'pnpm exec astro preview --host 127.0.0.1 --port 4331',
    url: 'http://127.0.0.1:4331/',
    reuseExistingServer: false,
  },
})
