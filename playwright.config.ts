import { defineConfig, devices } from '@playwright/test'
const remoteBase = process.env.OHYUSU_E2E_URL

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL: remoteBase ?? 'http://127.0.0.1:4331' },
  webServer: remoteBase ? undefined : {
    command: 'pnpm exec astro preview --host 127.0.0.1 --port 4331',
    url: 'http://127.0.0.1:4331/',
    reuseExistingServer: false,
  },
})
