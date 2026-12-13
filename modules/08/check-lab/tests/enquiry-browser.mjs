import assert from 'node:assert/strict';
import { chromium } from '../../../../project/node_modules/playwright/index.mjs';
import { startExample } from '../server.js';

const site = await startExample();
let browser;
try {
  browser = await chromium.launch({ headless: !process.argv.includes('--headed'),
    executablePath: process.env.COURSE_CHROMIUM, timeout: 10000 });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.route('**/*', route => new URL(route.request().url()).origin === site.origin
    ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let posts = 0;
  page.on('request', request => { if (request.method() === 'POST') posts++; });
  const heading = 'Enquire about website design';
  assert.equal((await page.goto(`${site.origin}/`)).status(), 200);
  await page.getByRole('link', { name: heading, exact: true }).click();
  assert.equal(page.url(), `${site.origin}/enquiry.html?service=website-design`);
  await page.getByRole('heading', { name: heading, exact: true }).waitFor();
  const send = page.getByRole('button', { name: 'Send enquiry' });
  await send.click();
  assert.equal(await page.getByLabel('Name').evaluate(field => field.validity.valueMissing), true);
  assert.equal(posts, 0);
  await page.getByLabel('Name').fill('Maya');
  await page.getByLabel('Email').fill('not-an-email');
  await page.getByLabel('Message').fill("I'd like a three-page site.");
  await send.click();
  assert.equal(await page.getByLabel('Email').evaluate(field => field.validity.typeMismatch), true);
  assert.equal(await page.getByRole('status').textContent(), '');
  assert.equal(posts, 0);
  await page.getByLabel('Email').fill('maya@example.com');
  const [response] = await Promise.all([
    page.waitForResponse(res => res.url() === `${site.origin}/enquiries` && res.request().method() === 'POST'),
    send.click(),
  ]);
  assert.equal(response.status(), 200);
  assert.deepEqual(response.request().postDataJSON(), { name: 'Maya', email: 'maya@example.com', message: "I'd like a three-page site." });
  await page.getByRole('status').getByText('Enquiry received, Maya.', { exact: true }).waitFor();
  assert.equal(posts, 1);
  assert.deepEqual(errors, []);
  await page.reload();
  assert.equal(await page.getByRole('status').textContent(), '');
  console.log(`PASS Chromium ${browser.version()}: services link, required/email guards (0 POST), exact local POST 200 and displayed acknowledgement, reload reset`);
} finally {
  try { await browser?.close(); } finally { await site.close(); }
}
