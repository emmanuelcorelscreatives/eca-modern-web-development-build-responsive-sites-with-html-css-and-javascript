import assert from 'node:assert/strict';
import { chromium, firefox } from 'playwright';
import { startServer } from '../server.mjs';

const engine = process.argv[2] ?? 'chromium';
const browserType = { chromium, firefox }[engine];
assert.ok(browserType === chromium || browserType === firefox, 'Choose chromium or firefox');
const browser = await browserType.launch({ headless: true,
  ...(engine === 'chromium' && process.env.COURSE_CHROMIUM ? { executablePath: process.env.COURSE_CHROMIUM } : {}) });
let site;
let examples;
let context;
let passed = 0;
const errors = [];
let page;
async function check(name, fn) { await fn(); passed++; console.log(`PASS ${passed}: ${name}`); }
async function text(selector) { return page.locator(selector).innerText(); }
async function count(n) { await page.waitForFunction(n => document.querySelectorAll('#service-list li').length === n, n); }
try {
  site = await startServer();
  examples = await startServer('examples');
  context = await browser.newContext();
  context.on('page', p => p.on('pageerror', e => errors.push(e.message)));
  page = await context.newPage();
  await check('all four pages, navigation links, headings and current-page marker', async () => {
    const checked = new Map();
    for (const file of ['index', 'services', 'about', 'contact']) {
      assert.equal((await page.goto(`${site.origin}/${file}.html`)).status(), 200);
      assert.equal(await page.locator('main h1').count(), 1);
      assert.equal(await page.locator('[aria-current=page]').count(), 1);
      const links = await page.locator('a').evaluateAll(elements => elements.map(e => e.href));
      for (const href of links) {
        const url = new URL(href);
        assert.equal(url.origin, site.origin);
        const fragment = url.hash.slice(1);
        url.hash = '';
        if (!checked.has(url.href)) {
          const response = await context.request.get(url.href);
          assert.equal(response.status(), 200);
          checked.set(url.href, await response.text());
        }
        if (fragment) assert.ok(checked.get(url.href).includes(`id="${fragment}"`), href);
      }
    }
  });
  await check('responsive widths 320/375/640/768/1280 (640 also models reduced CSS space)', async () => {
    for (const file of ['index', 'services', 'about', 'contact']) {
      await page.goto(`${site.origin}/${file}.html`);
      if (file === 'services') await count(3);
      for (const width of [320, 375, 640, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${file}: ${width}`);
      }
    }
    // Reduced CSS viewport is not a claim of browser-zoom assistive-tech testing.
  });
  await check('mobile menu keyboard, Escape and visible focus; skip link', async () => {
    await page.setViewportSize({ width: 375, height: 850 });
    await page.goto(site.origin);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.skip').evaluate(e => e === document.activeElement), true);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('main').evaluate(e => e === document.activeElement), true);
    await page.locator('#nav-toggle').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('#site-nav a').first().evaluate(e => e === document.activeElement), true);
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'none');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#site-nav').isVisible(), false);
    assert.equal(await page.locator('#nav-toggle').evaluate(e => e === document.activeElement), true);
  });
  await check('enquiry: invalid-field focus, error associations, correction and no network submission', async () => {
    await page.goto(`${site.origin}/contact.html`);
    const requests = [];
    const record = req => requests.push(req.method());
    page.on('request', record);
    await page.getByRole('button', { name: 'Check enquiry' }).click();
    assert.equal(await page.locator('#name').evaluate(e => e === document.activeElement), true);
    assert.equal(await page.locator('[aria-invalid=true]').count(), 4);
    assert.match(await page.locator('#email').getAttribute('aria-describedby'), /email-help email-error/);
    await page.locator('#name').fill('Test Gardener');
    await page.locator('#email').fill('invalid');
    await page.getByRole('button', { name: 'Check enquiry' }).click();
    assert.equal(await page.locator('#email').evaluate(e => e === document.activeElement), true);
    await page.locator('#email').fill('learner@example.test');
    await page.locator('#service').selectOption('planning');
    await page.locator('#details').fill('Please help plan a small garden bed.');
    await page.getByRole('button', { name: 'Check enquiry' }).click();
    assert.equal(await page.locator('[aria-invalid=true]').count(), 0);
    assert.equal(await page.locator('#email').getAttribute('aria-describedby'), 'email-help');
    assert.equal(await text('#enquiry-status'), 'Enquiry checked locally. Nothing was sent or saved.');
    assert.deepEqual(requests, []);
    page.off('request', record);
  });
  await check('quote four-hour boundary and rush; invalid edits clear stale result', async () => {
    await page.goto(`${site.origin}/services.html`);
    await count(3);
    await page.locator('#hours').fill('4');
    await page.locator('#turnaround').selectOption('rush');
    await page.getByRole('button', { name: 'Calculate estimate' }).click();
    assert.equal(await text('#quote-result'), 'Estimated total: $199.00 USD.');
    await page.locator('#hours').fill('0');
    assert.equal(await text('#quote-result'), '');
    await page.getByRole('button', { name: 'Calculate estimate' }).click();
    assert.equal(await page.locator('#hours').evaluate(e => e.validity.valid), false);
  });
  await check('filter/sort/spacing survive reload; corrupt preferences repair; blocked storage works', async () => {
    await page.locator('#category').selectOption('care');
    await count(2);
    await page.locator('#sort').selectOption('name');
    await page.locator('#spacing').selectOption('compact');
    await page.reload();
    await count(2);
    assert.equal(await page.locator('#spacing').inputValue(), 'compact');
    assert.deepEqual(await page.locator('#service-list h3').allTextContents(), ['Planting support', 'Seasonal maintenance']);
    for (const bad of ['{broken', 'null', '{"spacing":"broken"}']) {
      await page.evaluate(value => localStorage.setItem('cedar-stone.preferences', value), bad);
      await page.reload();
      await count(3);
      assert.equal(await page.locator('#spacing').inputValue(), 'comfortable');
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('cedar-stone.preferences')).spacing), 'comfortable');
    }
    const denied = await browser.newContext();
    await denied.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage denied'); } }));
    const p = await denied.newPage();
    await p.goto(`${site.origin}/services.html`);
    await p.waitForFunction(() => document.querySelectorAll('#service-list li').length === 3);
    await p.locator('#category').selectOption('care');
    assert.equal(await p.locator('#service-list li').count(), 2);
    await denied.close();
  });
  await check('API HTTP error/malformed JSON/schema retain last good list; healthy recovery and empty', async () => {
    for (const response of [
      { status: 503, body: '{}' }, { status: 200, body: '{invalid' },
      { status: 200, body: '{"services":[{"id":"bad","name":null}]}' },
    ]) {
      await page.route('**/data/services.json', route => route.fulfill({ ...response, contentType: 'application/json' }));
      await page.locator('#refresh').click();
      await page.waitForFunction(() => document.querySelector('#listing-status').textContent.includes('failed'));
      assert.equal(await page.locator('#service-list li').count(), 3);
      assert.equal(await page.locator('#refresh').getAttribute('aria-disabled'), 'false');
      await page.unroute('**/data/services.json');
    }
    await page.locator('#refresh').click();
    await page.waitForFunction(() => !document.querySelector('#listing-status').textContent.includes('failed'));
    await count(3);
    await page.route('**/data/services.json', route => route.fulfill({ json: { services: [] } }));
    await page.locator('#refresh').click();
    await count(0);
    assert.match(await text('#listing-status'), /catalogue is empty/);
    await page.unroute('**/data/services.json');
  });
  await check('initial network failure does not masquerade as empty or successful data', async () => {
    await page.route('**/data/services.json', route => route.abort());
    await page.reload();
    await page.waitForFunction(() => document.querySelector('#listing-status').textContent.includes('failed'));
    assert.match(await text('#listing-status'), /No catalogue available yet/);
    assert.equal(await page.locator('#service-list li').count(), 0);
    await page.unroute('**/data/services.json');
    await page.locator('#refresh').click();
    await count(3);
  });
  await check('slow loading retains data, cancel allows retry; late response does not replace list', async () => {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route('**/data/services.json', async route => {
      await gate;
      try { await route.fulfill({ json: { services: [] } }); } catch { /* cancelled */ }
    });
    await page.locator('#refresh').click();
    await page.waitForFunction(() => document.querySelector('#listing-status').textContent.includes('Updating'));
    assert.equal(await page.locator('#service-list li').count(), 3);
    await page.locator('#cancel').click();
    assert.match(await text('#listing-status'), /cancelled/);
    release();
    await page.unroute('**/data/services.json', undefined, { behavior: 'wait' });
    await page.locator('#refresh').click();
    await page.waitForFunction(() => document.querySelector('#refresh').getAttribute('aria-disabled') === 'false');
    await count(3);
  });
  await check('untrusted service names rendered as literal text, not markup', async () => {
    await page.route('**/data/services.json', route => route.fulfill({ json: { services: [
      { id: 'literal', category: 'care', name: '<b>Garden</b>', summary: 'Text only' },
    ] } }));
    await page.locator('#refresh').click();
    await count(1);
    assert.equal(await page.locator('#service-list b').count(), 0);
    assert.equal(await text('#service-list h3'), '<b>Garden</b>');
    await page.unroute('**/data/services.json');
  });
  await check('JS-off fallback retains navigation, services and honest non-sending contact', async () => {
    const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
    const p = await nojs.newPage();
    await p.goto(`${site.origin}/services.html`);
    assert.equal(await p.locator('nav').isVisible(), true);
    assert.equal(await p.locator('#planning').isVisible(), true);
    await p.goto(`${site.origin}/contact.html`);
    assert.equal(await p.locator('#enquiry').isVisible(), false);
    assert.match(await p.locator('noscript').innerText(), /Nothing will be sent/);
    await nojs.close();
  });
  await check('lesson 37 starter reproduces loss; solution retains valid/slow/failed/malformed data', async () => {
    await page.goto(`${examples.origin}/api-retention/starter.html`);
    await page.locator('#scenario').selectOption('failed');
    await page.locator('#refresh').click();
    await page.waitForFunction(() => !document.querySelector('#refresh').disabled);
    assert.equal(await page.locator('#services li').count(), 0, 'seeded failure reproduced');
    await page.goto(`${examples.origin}/api-retention/solution.html`);
    for (const scenario of ['malformed', 'failed']) {
      await page.locator('#scenario').selectOption(scenario);
      await page.locator('#refresh').click();
      await page.waitForFunction(() => !document.querySelector('#refresh').disabled);
      assert.equal(await page.locator('#services li').count(), 2);
    }
    await page.locator('#scenario').selectOption('slow');
    await page.locator('#refresh').click();
    assert.equal(await page.locator('#services li').count(), 2);
    await page.waitForFunction(() => !document.querySelector('#refresh').disabled);
    assert.equal(await page.locator('#services li').count(), 1);
    await page.locator('#scenario').selectOption('failed');
    await page.locator('#refresh').click();
    await page.waitForFunction(() => !document.querySelector('#refresh').disabled);
    assert.equal(await text('#services h2'), 'Service consultation');
    await page.goto(`${examples.origin}/api-retention/solution.html?http=1`);
    await page.locator('#refresh').click();
    await page.waitForFunction(() => !document.querySelector('#refresh').disabled);
    assert.equal(await text('#services h2'), 'Local consultation');
  });
  await check('lesson 43 bad link returns 404; repaired relative link reaches correct heading', async () => {
    await page.goto(`${examples.origin}/release-links/starter.html`);
    const response = page.waitForResponse(r => r.url().endsWith('/release-links/service.html'));
    await page.getByRole('link', { name: 'Services' }).click();
    assert.equal((await response).status(), 404);
    await page.goto(`${examples.origin}/release-links/index.html`);
    await page.getByRole('link', { name: 'Services' }).click();
    assert.equal(await text('h1'), 'Services');
  });
  await check('lesson 46 seeded missing keyboard outline, repaired visible outline', async () => {
    for (const file of ['starter', 'solution']) {
      await page.goto(`${examples.origin}/focus-regression/${file}.html`);
      for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
      assert.equal(await page.locator('button').evaluate(e => e === document.activeElement), true);
      const outline = await page.locator('button').evaluate(e => getComputedStyle(e).outlineStyle);
      assert.equal(outline === 'none', file === 'starter');
    }
  });
  await check('lesson 7: no-style navigation label describes the actual destination', async () => {
    for (const [file, label] of [['starter', 'More'], ['solution', 'Services']]) {
      await page.goto(`${examples.origin}/navigation/${file}.html`);
      await page.evaluate(() => { for (const sheet of document.styleSheets) sheet.disabled = true; });
      await page.getByRole('navigation').getByRole('link', { name: label, exact: true }).click();
      assert.match(await text('h1'), /repair services/i);
      assert.equal(await page.getByRole('navigation').getByRole('link', { name: 'Services', exact: true }).count(), 1);
    }
  });
  await check('lesson 13: 320px overflow reproduced and repaired with readable copy', async () => {
    await page.setViewportSize({ width: 320, height: 850 });
    for (const file of ['starter', 'solution']) {
      await page.goto(`${examples.origin}/overflow/${file}.html`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), file === 'starter');
    }
    assert.equal(await page.locator('.service-card p').first().evaluate(e => getComputedStyle(e).fontSize), '16px');
  });
  await check('lesson 19: generic/unassociated starter errors versus focused, specific solution', async () => {
    for (const file of ['starter', 'solution']) {
      await page.goto(`${examples.origin}/enquiry/${file}.html`);
      await page.getByRole('button', { name: 'Send enquiry' }).focus();
      await page.keyboard.press('Enter');
      if (file === 'starter') {
        assert.equal(await text('#name-error'), 'Check this field.');
        assert.equal(await page.locator('#name').getAttribute('aria-describedby'), null);
      } else {
        assert.equal(await text('#name-error'), 'Enter your name.');
        assert.equal(await page.locator('#name').getAttribute('aria-describedby'), 'name-error');
        assert.equal(await page.locator('#name').evaluate(e => e === document.activeElement), true);
      }
    }
  });
  await check('lesson 40: home request count and local asset payload budget', async () => {
    const measurements = [];
    const sample = await browser.newPage();
    const requests = [];
    sample.on('response', response => {
      if (response.url().startsWith(`${site.origin}/`) && response.ok()) requests.push(response);
    });
    try {
      await sample.goto(site.origin, { waitUntil: 'load' });
      for (const response of requests) measurements.push((await response.body()).length);
      const payload = measurements.reduce((sum, size) => sum + size, 0);
      assert.equal(requests.length, 4); // HTML, CSS, navigation module and SVG.
      assert.ok(payload < 16 * 1024, `homepage asset payload: ${payload} bytes`);
      console.log(`Local homepage: ${requests.length} successful responses, ${payload} decoded body bytes (not wire bytes or a timing benchmark).`);
    } finally { await sample.close(); }
  });
  assert.deepEqual(errors, [], 'no unhandled browser exceptions');
  console.log(JSON.stringify({ engine, browser: browser.version(), passed, pageErrors: errors, environment: 'local loopback; synthetic JSON and intercepted fixtures; not production or manual accessibility acceptance' }));
} finally {
  await Promise.allSettled([context?.close()]);
  await browser.close();
  await Promise.all([site?.close(), examples?.close()]);
}
