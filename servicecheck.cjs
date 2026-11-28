const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const results = {};
  for (const [name, vp] of [['desktop', {width:1440,height:900}], ['tablet', {width:820,height:1100}], ['mobile', {width:390,height:844}]]) {
    const page = await browser.newPage({ viewport: vp });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
    await page.locator('#logo-service').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const tabs = page.locator('#logo-service [role="tab"]');
    const panelStates = [];
    for (let i = 0; i < 6; i++) {
      await tabs.nth(i).click();
      await page.waitForTimeout(120);
      panelStates.push(await page.evaluate(() => {
        const t = document.querySelector('#logo-service [role="tab"][aria-selected="true"]');
        const p = [...document.querySelectorAll('#logo-service [role="tabpanel"]')].find(x => !x.hidden);
        return { tab: t?.textContent.trim(), panel: p?.id, title: p?.querySelector('h3')?.textContent.trim(), visible: !!p && !p.hidden };
      }));
    }
    // keyboard nav
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(120);
    const keyboard = await page.evaluate(() => document.querySelector('#logo-service [role="tab"][aria-selected="true"]')?.textContent.trim());

    const layout = await page.evaluate(() => {
      const s = document.getElementById('logo-service');
      const c = document.getElementById('logo-service-title');
      const r = s.getBoundingClientRect();
      const h = document.documentElement;
      return {
        sectionW: Math.round(r.width), viewportW: window.innerWidth,
        fullWidth: Math.round(r.width) === window.innerWidth,
        titleFont: getComputedStyle(c).fontSize,
        bodyOverflow: h.scrollWidth - h.clientWidth,
        tabsScrollable: (() => { const l = document.querySelector('.logo-tabs__list'); return l.scrollWidth > l.clientWidth; })(),
        visualBelow: (() => {
          const v = document.querySelector('.logo-service__visual').getBoundingClientRect();
          const t = document.querySelector('.logo-tabs').getBoundingClientRect();
          return v.top > t.bottom;
        })(),
        ctaHrefs: [...document.querySelectorAll('#logo-service [data-fiverr]')].map(a => a.href),
        ctaTarget: document.querySelector('#logo-service [data-fiverr]')?.target,
        ctaRel: document.querySelector('#logo-service [data-fiverr]')?.rel,
      };
    });
    await page.screenshot({ path: `C:\\Users\\PC\\pg-service-${name}.png`, fullPage: false });
    results[name] = { panelStates, keyboard, layout, errors };
    await page.close();
  }
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
