const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.locator('#logo-service').scrollIntoViewIfNeeded();
  const bad = await page.evaluate(() => {
    const w = window.innerWidth;
    return [...document.querySelectorAll('#logo-service *')].map(el => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, cls: el.className?.toString().slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 30) };
    }).filter(x => x.right > w + 2 || x.left < -2).sort((a,b) => b.right - a.right).slice(0, 20);
  });
  console.log(JSON.stringify(bad, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
