// Opens the site root and every slide, then drives the deck by keyboard and by touch.
// Needs Playwright and Chrome: node tests/deck.cjs http://127.0.0.1:8000/
const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:8000/';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const watch = (page) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => r.status() >= 400 && !/favicon/.test(r.url()) && errors.push(r.status() + ' ' + r.url()));
      return errors;
    };
    const index = (page) => page.evaluate(() => window.deck.index);

    const desk = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const deskErrors = watch(desk);
    await desk.goto(base + '#s3');
    await desk.waitForURL(/workflows_agentbuilder_workshop\.html/);
    await desk.waitForFunction(() => window.deck);
    assert.equal(await index(desk), 2, 'the root keeps the slide in the address');
    const total = await desk.locator('#deck .slide').count();
    for (let i = 0; i < total; i++) await desk.evaluate((n) => window.deck.show(n), i);
    assert.equal(await index(desk), total - 1);
    await desk.keyboard.press('Home');
    await desk.keyboard.press('ArrowRight');
    assert.equal(await index(desk), 1);
    await desk.keyboard.press('g');
    assert.ok(await desk.locator('#jump').isVisible());
    await desk.locator('.jt').nth(8).click();
    assert.equal(await index(desk), 8);
    assert.deepEqual(deskErrors, []);

    const context = await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined });
    const phone = await context.newPage();
    const phoneErrors = watch(phone);
    await phone.goto(base + 'workflows_agentbuilder_workshop.html');
    await phone.waitForFunction(() => window.deck);
    const cdp = await context.newCDPSession(phone);
    const swipe = async (from, to) => {
      const { w, h } = await phone.evaluate(() => ({ w: innerWidth, h: innerHeight }));
      const at = (x) => [{ x: w * x, y: h * 0.6 }];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(from) });
      for (let k = 1; k <= 4; k++)
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(from + ((to - from) * k) / 4) });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await phone.waitForTimeout(120);
    };
    await swipe(0.8, 0.3);
    assert.equal(await index(phone), 1, 'swipe left goes forward once');
    await swipe(0.3, 0.8);
    assert.equal(await index(phone), 0, 'swipe right goes back once');
    await phone.locator('#hud').tap();
    assert.ok(await phone.locator('#jump').isVisible(), 'the slide number opens the contents');
    if (process.env.SHOTS) await phone.screenshot({ path: process.env.SHOTS + '/contents.png' });
    await phone.locator('#hud').tap();
    assert.ok(!(await phone.locator('#jump').isVisible()), 'and closes it again');
    if (process.env.SHOTS) await phone.screenshot({ path: process.env.SHOTS + '/phone.png' });
    await phone.locator('#hud').tap();
    await phone.locator('.jt').nth(4).tap();
    assert.equal(await index(phone), 4);
    assert.deepEqual(phoneErrors, []);
    console.log(total + ' slides, keyboard and touch controls OK');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
