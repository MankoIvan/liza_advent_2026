import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4179/liza_advent_2026/'

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { baseURL, channel: 'chrome', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run dev -- --bypass-lock --host 127.0.0.1 --port 4179 --strictPort --base /liza_advent_2026/',
    url: baseURL,
    env: { ADVENT_USER_PASSWORD: 'test-user', ADVENT_ADMIN_PASSWORD: 'test-admin' },
  },
})
