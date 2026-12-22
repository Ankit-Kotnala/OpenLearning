import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolveContentRevision } from '../scripts/resolve-content-revision.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const approved = 'a'.repeat(40);
const manual = 'b'.repeat(40);

test('main pushes use only the pinned approved content revision', () => {
  assert.equal(resolveContentRevision({ eventName: 'push', approvedRevision: approved, dispatchRevision: manual }), approved);
  assert.throws(() => resolveContentRevision({ eventName: 'push', dispatchRevision: manual }), /PRIVATE_CONTENT_APPROVED_REVISION/);
  for (const invalid of ['', 'a'.repeat(39), 'A'.repeat(40), `${approved}\nrevision=other`, 'z'.repeat(40)]) {
    assert.throws(() => resolveContentRevision({ eventName: 'push', approvedRevision: invalid }), /full lowercase/);
  }
});

test('manual releases require their own explicit reviewed revision', () => {
  assert.equal(resolveContentRevision({ eventName: 'workflow_dispatch', dispatchRevision: manual, approvedRevision: approved }), manual);
  assert.throws(() => resolveContentRevision({ eventName: 'workflow_dispatch', approvedRevision: approved }), /Provide the full lowercase/);
  assert.throws(() => resolveContentRevision({ eventName: 'pull_request', approvedRevision: approved }), /Only a main push or manual release/);
});

test('revision resolver emits a safe workflow output and fails closed', () => {
  const script = 'scripts/resolve-content-revision.mjs';
  const ok = spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8', env: { ...process.env, GITHUB_EVENT_NAME: 'push', APPROVED_CONTENT_REVISION: approved } });
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(ok.stdout, `revision=${approved}\n`);
  const bad = spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8', env: { ...process.env, GITHUB_EVENT_NAME: 'push', APPROVED_CONTENT_REVISION: `${approved}\nrevision=other` } });
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout, '');
  assert.match(bad.stderr, /PRIVATE_CONTENT_APPROVED_REVISION/);
});

test('automatic deployment keeps production checks and the private release guard', async () => {
  const workflow = await readFile(new URL('../.github/workflows/production-release.yml', import.meta.url), 'utf8');
  assert.match(workflow, /on:\s*\n\s*push:\s*\n\s*branches:\s*\[main\]/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /needs:\s*verify/);
  assert.match(workflow, /environment:\s*production/);
  assert.match(workflow, /APPROVED_CONTENT_REVISION:\s*\$\{\{\s*vars\.PRIVATE_CONTENT_APPROVED_REVISION\s*\}\}/);
  assert.match(workflow, /CONTENT_REVISION:\s*\$\{\{\s*steps\.content_revision\.outputs\.revision\s*\}\}/);
  assert.match(workflow, /git -C \.private-content rev-parse HEAD/);
  assert.match(workflow, /OPENLEARNING_REQUIRE_PRIVATE_RELEASE:\s*'1'/);
});
