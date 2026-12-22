import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { filterApprovedPublicAdditions, findPublicContentAdditions } from '../scripts/check-public-content.mjs';

test('public content guard permits corrections and detects accidental new source material', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ol-public-policy-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const save = async (path, value) => writeFile(join(dir, path), JSON.stringify(value));
  try {
    git('init', '-q');
    await mkdir(join(dir, 'content-library'), { recursive: true });
    await mkdir(join(dir, 'src/content/lessons'), { recursive: true });
    await mkdir(join(dir, 'src/data'), { recursive: true });
    await save('content-library/lesson-drafts.json', { lessons: [{ id: 'existing', title: 'Original' }] });
    await save('content-library/questions.json', { questions: [{ id: 'question-one' }] });
    await save('content-library/question-expansions.json', { questionPacks: [{ courseId: 'python', questions: [['original']] }] });
    await writeFile(join(dir, 'src/content/lessons/existing.ts'), 'existing');
    await writeFile(join(dir, 'src/data/learning.ts'), `const paths = [{ slug: 'existing-course' }];`);
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'baseline');
    assert.equal(findPublicContentAdditions(git('rev-parse', 'HEAD'), dir), null);
    await mkdir(join(dir, 'scripts'), { recursive: true });
    await writeFile(join(dir, 'scripts/check-public-content.mjs'), '// policy enabled');
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'enable policy');
    const base = git('rev-parse', 'HEAD');
    await save('content-library/lesson-drafts.json', { lessons: [{ id: 'existing', title: 'Correction' }] });
    assert.deepEqual(findPublicContentAdditions(base, dir), []);
    await save('content-library/lesson-drafts.json', { lessons: [{ id: 'existing' }, { id: 'new-note' }] });
    await save('content-library/questions.json', { questions: [{ id: 'question-one' }, { id: 'question-two' }] });
    await save('content-library/question-expansions.json', { questionPacks: [{ courseId: 'python', questions: [['original'], ['new']] }] });
    await writeFile(join(dir, 'src/content/lessons/new-lesson.ts'), 'new');
    await writeFile(join(dir, 'src/data/learning.ts'), `const paths = [{ slug: 'existing-course' }, { slug: 'new-course' }];`);
    git('add', '.');
    const errors = findPublicContentAdditions(base, dir).join('\n');
    assert.match(errors, /new-lesson\.ts/);
    assert.match(errors, /new-note/);
    assert.match(errors, /question-two/);
    assert.match(errors, /practice questions for python/);
    assert.match(errors, /new-course/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});


test('a pinned release exception permits only listed changes on the expected base with exact files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ol-public-release-'));
  try {
    await mkdir(join(dir, 'content-library'), { recursive: true });
    await mkdir(join(dir, 'src/data'), { recursive: true });
    const files = {
      'content-library/lesson-drafts.json': 'approved lessons',
      'content-library/question-expansions.json': 'approved questions',
      'src/data/learning.ts': 'approved course',
    };
    for (const [path, content] of Object.entries(files)) await writeFile(join(dir, path), content);
    const approval = {
      base: 'a'.repeat(40),
      files: Object.fromEntries(Object.entries(files).map(([path, content]) => [path, createHash('sha256').update(content).digest('hex')])),
      allowed: ['new public lessons record: java-arrays', 'new public practice questions for java'],
    };
    const problems = [...approval.allowed, 'new public lessons record: unrelated', 'new public practice questions for python'];
    assert.deepEqual(filterApprovedPublicAdditions(problems, approval.base, dir, approval), problems.slice(2));
    assert.deepEqual(filterApprovedPublicAdditions(problems, 'b'.repeat(40), dir, approval), problems);
    for (const [path, content] of Object.entries(files)) {
      await writeFile(join(dir, path), content + ' tampered');
      assert.deepEqual(filterApprovedPublicAdditions(problems, approval.base, dir, approval), problems, path);
      await writeFile(join(dir, path), content);
    }
    await rm(join(dir, 'content-library/lesson-drafts.json'));
    assert.deepEqual(filterApprovedPublicAdditions(problems, approval.base, dir, approval), problems);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('stacked release approval accepts only the identical base tree and exact files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ol-stacked-release-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  try {
    git('init', '-q');
    await mkdir(join(dir, 'src'), { recursive: true });
    await writeFile(join(dir, 'src/approved.txt'), 'approved source');
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'base');
    const base = git('rev-parse', 'HEAD');
    const baseTree = git('rev-parse', 'HEAD^{tree}');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--allow-empty', '-qm', 'same content, different commit');
    const sameTreeCommit = git('rev-parse', 'HEAD');
    assert.notEqual(base, sameTreeCommit);
    const approval = {
      base,
      baseTree,
      files: { 'src/approved.txt': createHash('sha256').update('approved source').digest('hex') },
      allowed: ['new public lessons record: approved'],
    };
    const problems = [...approval.allowed, 'new public lessons record: unrelated'];
    assert.deepEqual(filterApprovedPublicAdditions(problems, sameTreeCommit, dir, approval), problems.slice(1));
    const multipleTrees = { ...approval, baseTree: undefined, baseTrees: ['0'.repeat(40), baseTree] };
    assert.deepEqual(filterApprovedPublicAdditions(problems, sameTreeCommit, dir, multipleTrees), problems.slice(1));
    const otherRelease = { ...approval, files: { 'src/approved.txt': '0'.repeat(64) } };
    assert.deepEqual(filterApprovedPublicAdditions(problems, base, dir, [otherRelease, approval]), problems.slice(1));
    await writeFile(join(dir, 'src/approved.txt'), 'tampered source');
    assert.deepEqual(filterApprovedPublicAdditions(problems, sameTreeCommit, dir, approval), problems);
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'different tree');
    await writeFile(join(dir, 'src/approved.txt'), 'approved source');
    assert.deepEqual(filterApprovedPublicAdditions(problems, git('rev-parse', 'HEAD'), dir, approval), problems);
    assert.deepEqual(filterApprovedPublicAdditions(problems, git('rev-parse', 'HEAD'), dir, multipleTrees), problems);
    assert.deepEqual(filterApprovedPublicAdditions(problems, 'f'.repeat(40), dir, approval), problems);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
