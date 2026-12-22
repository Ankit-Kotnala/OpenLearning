import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

// Exercise the shipped example's actual event handler in addition to the
// browser checks of layout and keyboard navigation.
test('web homepage example keeps its tip, label and accessible state in sync', async () => {
  const html = await readFile(new URL('../public/examples/web/index.html', import.meta.url), 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<main id="main">/);
  assert.match(html, /aria-controls="tip"/);
  const code = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(code, 'example includes its interaction');
  const button = {
    textContent: 'Show tip', state: 'false', handler: null,
    getAttribute(name) { assert.equal(name, 'aria-expanded'); return this.state; },
    setAttribute(name, value) { assert.equal(name, 'aria-expanded'); this.state = value; },
    addEventListener(name, handler) { assert.equal(name, 'click'); this.handler = handler; },
  };
  const tip = { hidden: true };
  const document = { querySelector(selector) { return selector === '#tip-toggle' ? button : selector === '#tip' ? tip : null; } };
  vm.runInNewContext(code, { document });
  assert.equal(typeof button.handler, 'function');
  button.handler();
  assert.deepEqual([button.textContent, button.state, tip.hidden], ['Hide tip', 'true', false]);
  button.handler();
  assert.deepEqual([button.textContent, button.state, tip.hidden], ['Show tip', 'false', true]);
});
