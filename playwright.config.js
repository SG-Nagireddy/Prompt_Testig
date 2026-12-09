const { defineConfig } = require('@playwright/test');

const fs = require('fs');
const path = require('path');

let baseURL = process.env.BASE_URL || 'http://localhost:4000';
try {
  const portFile = path.join(__dirname, 'data', 'port.txt');
  if (fs.existsSync(portFile)) {
    const p = fs.readFileSync(portFile, 'utf-8').trim();
    if (p) baseURL = `http://localhost:${p}`;
  }
} catch (e) {
  // ignore
}

module.exports = defineConfig({
  testDir: 'tests',
  timeout: 30000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  reporter: [['html', { open: 'never' }]],
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', video: 'retain-on-failure' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
});
