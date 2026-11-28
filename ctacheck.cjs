const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.locator('#logo-service').scrollIntoViewIfNeeded();
  const out = {};
  for (const [name, idx] of [['overview', 0], ['start', 5]]) {
    await page.locator('#logo-service [role="tab"]').nth(idx).click();
    await page.waitForTimeout(200);
    out[name] = await page.evaluate(() => {
      const a = [...document.querySelectorAll('#logo-service .logo-panel:not([hidden]) [data-fiverr]')][0];
      const r = a?.getBoundingClientRect();
      const sec = [...document.querySelectorAll('#logo-service .logo-panel:not([hidden]) .logo-cta-secondary')][0];
      return { cta: r && { w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 0 }, secondary: !!sec, href: a?.href };
    });
  }
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
