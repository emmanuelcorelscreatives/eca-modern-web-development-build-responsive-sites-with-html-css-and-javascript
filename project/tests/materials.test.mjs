import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../../', import.meta.url));
async function files(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules', '.playwright-browsers'].includes(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await files(path));
    else result.push(path);
  }
  return result;
}
test('all local Markdown file links resolve within the repository', async () => {
  const markdown = (await files(repo)).filter(path => path.endsWith('.md'));
  let count = 0;
  for (const file of markdown) {
    const content = await readFile(file, 'utf8');
    for (const [, link] of content.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
      if (/^(?:https?:|mailto:|#)/.test(link)) continue;
      const target = resolve(dirname(file), decodeURI(link.split('#')[0]));
      assert.ok(target.startsWith(repo), `${file}: link escapes repository`);
      assert.ok((await stat(target)).isFile() || (await stat(target)).isDirectory(), `${file}: ${link}`);
      count++;
    }
  }
  assert.ok(count > 180);
});
test('runnable samples have clean document endings and no handout wrapper text', async () => {
  const roots = ['../site/', '../examples/'];
  for (const file of (await Promise.all(roots.map(root => files(fileURLToPath(new URL(root, import.meta.url)))))).flat()) {
    if (!/\.(?:html|mjs|css|svg|json)$/.test(file)) continue;
    const content = await readFile(file, 'utf8');
    assert.ok(!content.includes('Verified course plan date:'), file);
    if (file.endsWith('.html')) {
      assert.match(content, /^<!doctype html>/i, file);
      assert.match(content.trimEnd(), /<\/html>$/i, file);
    }
  }
});
