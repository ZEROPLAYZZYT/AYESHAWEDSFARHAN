// Renders card.html to invitation-card.png (1080x1350 @2x).
// Setup once: npm i playwright-core
const { chromium } = require('playwright-core');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({ viewport: { width: 1128, height: 1400 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file:///' + path.join(__dirname, 'card.html').replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.locator('.card').screenshot({ path: path.join(__dirname, 'invitation-card.png') });
  await browser.close();
  console.log('Wrote invitation-card.png');
})();
