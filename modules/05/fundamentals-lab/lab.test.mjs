import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { calculateEstimate } from './22-modules/solution/estimate.mjs';
import { calculateQuote as seeded } from './23-debugging/starter/estimator.js';
import { calculateQuote as repaired } from './23-debugging/extension-repair/estimator.js';
import { startPreview } from './preview.mjs';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
test('20: number, comparison and concatenation warm-up', () => {
  assert.equal(80 * 3, 240);
  assert.equal(3 >= 3, true);
  assert.equal(2 >= 3, false);
  assert.equal('80' + 3, '803');
  assert.equal(80 + 3, 83);
});
for (const [input, amounts, discount, total] of [['2', [80, 160], 0, 185], ['3', [80, 160, 240], 24, 241],
  ['0'], ['2.5'], ['"3"']]) {
  test(`20: visits = ${input}`, async () => {
    const code = await read('./20-visits/console.js');
    assert.match(code, /const visits = 3;/);
    const logs = [];
    runInNewContext(code.replace('const visits = 3;', `const visits = ${input};`), {
      console: { log: (...args) => logs.push(args) },
    }, { timeout: 1000 });
    assert.deepEqual(logs, amounts ? [...amounts.map((amount, i) => ['Visit', i + 1, 'subtotal', amount]),
      ['Subtotal:', amounts.at(-1), 'Discount:', discount, 'Total:', total]] : [['Enter a positive whole number of visits.']]);
  });
}
test('21: exact data shape, selections and independent transformed objects', async () => {
  const logs = [], tables = [];
  const clone = value => JSON.parse(JSON.stringify(value));
  runInNewContext(await read('./21-data/console.js'), { console: {
    log: (...args) => logs.push(clone(args)), table: value => tables.push(clone(value)),
  } }, { timeout: 1000 });
  assert.deepEqual(logs.slice(0, 3), [[30000], [false, true], [[30000, 24000]]]);
  assert.deepEqual(tables[0].map(row => row.id), ['landing', 'contact']);
  assert.deepEqual(Object.keys(logs[3][0].original), ['id', 'label', 'unitPriceCents', 'units']);
  assert.deepEqual(tables[1].map(row => row.lineTotalCents), [30000, 24000]);
  assert.deepEqual(tables[2], [{ id: 'gallery', label: 'Image gallery', units: 1, unitPriceCents: 8000, lineTotalCents: 8000 }]);
  assert.deepEqual(logs.slice(4), [['Earlier selection:', ['landing', 'contact']], ['Earlier amounts:', [30000, 24000]], ['Source option count:', 3]]);
});
test('22: printed check imports the extracted function without a browser', () => {
  const run = spawnSync(process.execPath, [fileURLToPath(new URL('./22-modules/solution/check.mjs', import.meta.url))], { encoding: 'utf8', timeout: 5000 });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout.trim(), '{ design: 265, maintenance: 140, noSetup: 100 }');
  const request = Object.freeze({ setupFee: 0, hourlyRate: 50, hours: 2 });
  assert.equal(calculateEstimate(request), 100);
});
test('23: preserve exact breakpoint line, seeded wrong result and isolated repair', async () => {
  const before = await read('./23-debugging/starter/estimator.js');
  const after = await read('./23-debugging/extension-repair/estimator.js');
  assert.equal(before.split('\n')[4].trim(), 'const hourlyRate = hour >= 5 ? 65 : 80;');
  assert.equal(before.split('\n')[5].trim(), 'total += hourlyRate;');
  assert.equal(after, before.replace('hour >= 5', 'hour > 5'));
  for (const [hours, rush, actual, expected] of [[4, false, 440, 440], [5, false, 505, 520], [6, false, 570, 585], [5, true, 631, 650]]) {
    assert.equal(seeded({ hours, rush }), actual);
    assert.equal(repaired({ hours, rush }), expected);
  }
});
test('22–23: isolated preview supplies exact module bytes and JavaScript MIME', async () => {
  const preview = await startPreview();
  try {
    const paths = ['/22-modules/starter/index.html', '/22-modules/starter/app.mjs', '/22-modules/solution/index.html',
      '/22-modules/solution/app.mjs', '/22-modules/solution/estimate.mjs', ...['starter', 'extension-repair'].flatMap(stage =>
        ['debug.html', 'debug-case.js', 'estimator.js'].map(name => `/23-debugging/${stage}/${name}`))];
    const index = await (await fetch(preview.origin)).text();
    for (const path of paths) {
      const response = await fetch(preview.origin + path);
      assert.equal(response.status, 200, path);
      assert.match(response.headers.get('content-type'), path.endsWith('.html') ? /^text\/html/ : /^text\/javascript/);
      assert.equal(await response.text(), await read(`.${path}`));
      if (path.endsWith('.html')) assert.ok(index.includes(`href="${path}"`));
    }
    assert.equal((await fetch(preview.origin + '/package.json')).status, 404);
    assert.equal((await fetch(preview.origin + '/22-modules/starter/index.html', { method: 'POST' })).status, 405);
  } finally { await preview.close(); }
});
