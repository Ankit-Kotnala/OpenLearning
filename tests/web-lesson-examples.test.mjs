import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

async function example(slug) {
  const source = await readFile(new URL(`../src/content/lessons/${slug}.ts`, import.meta.url), 'utf8');
  const json = source.match(/const lesson: Lesson = (\{[\s\S]*\});\n\nexport default lesson;/)?.[1];
  assert.ok(json, `${slug} has lesson data`);
  const lesson = JSON.parse(json);
  const code = lesson.sections.find(section => section.code)?.code;
  assert.ok(code, `${slug} has an example`);
  return code;
}

test('JavaScript introduction example produces its stated output', async () => {
  const code = await example('web-javascript-fundamentals');
  const lines = [];
  vm.runInNewContext(code.source, { console: { log(value) { lines.push(String(value)); } } });
  assert.equal(lines.join('\n'), code.output);
});

test('fetch lesson handles success, HTTP errors, malformed data and network failures', async () => {
  const code = await example('web-fetch-and-http');
  async function run(fetch) {
    const message = { textContent: '' };
    await vm.runInNewContext(code.source, { document: { querySelector: () => message }, fetch });
    return message.textContent;
  }
  assert.equal(await run(async () => ({ ok: true, json: async () => ({ title: 'A useful title' }) })), 'A useful title');
  assert.equal(await run(async () => ({ ok: false, status: 404 })), 'Could not load the title.');
  assert.equal(await run(async () => ({ ok: true, json: async () => ({ title: 42 }) })), 'Could not load the title.');
  assert.equal(await run(async () => ({ ok: true, json: async () => { throw new SyntaxError('invalid JSON'); } })), 'Could not load the title.');
  assert.equal(await run(async () => { throw new Error('network'); }), 'Could not load the title.');
});
