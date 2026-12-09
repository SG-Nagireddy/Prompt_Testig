import { test, expect } from '@playwright/test';

test('create prompt via UI and capture screenshot', async ({ page, baseURL }) => {
  await page.goto('/');
  await expect(page.locator('#createForm')).toBeVisible();

  await page.fill('#name', 'UI Test Prompt');
  await page.fill('#text', 'Explain Playwright fixtures.');

    // click submit and wait until the output pre contains text (less fragile than response predicate)
    await page.click('button[type="submit"]');

    // wait for output text to be populated (timeout increased for slower CI)
    await page.waitForFunction(() => {
      const el = document.getElementById('output');
      return !!(el && el.textContent && el.textContent.trim().length > 0);
    }, null, { timeout: 10000 });

    const outputText = await page.locator('#output').textContent();
    expect(outputText).toBeTruthy();

    let body: any = {};
    try {
      body = JSON.parse(outputText || '{}');
    } catch (e) {
      // non-json output — fail the test with helpful message
      throw new Error('Output is not valid JSON: ' + String(outputText));
    }

    expect(body).toHaveProperty('id');

    // ensure output directory exists and capture screenshot for reference
    const fs = require('fs');
    const path = require('path');
    const outDir = path.join(process.cwd(), 'test-results', 'screenshots');
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    await page.screenshot({ path: path.join(outDir, 'ui-result.png'), fullPage: true });
    // also save the page as a replayable trace (Playwright trace already configured on-first-retry)
    // video will be saved automatically for chromium on failure per config
});
