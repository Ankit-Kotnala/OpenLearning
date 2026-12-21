import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLibrary } from '../scripts/library-data.mjs';

const script = fileURLToPath(new URL('../public/examples/python/reading-log.py', import.meta.url));
const pythonAvailable = spawnSync('python3', ['--version'], { encoding: 'utf8' }).status === 0;

test('Python reading project handles sample, empty, invalid and tied data', { skip: !pythonAvailable && 'Python 3 is not installed' }, async () => {
  const directory = await mkdtemp(join(tmpdir(), 'openlearning-reading-log-'));
  const path = join(directory, 'reading.csv');
  const run = () => spawnSync('python3', [script, path], { encoding: 'utf8' });
  try {
    await writeFile(path, 'day,minutes\nMonday,20\nTuesday,40\nWednesday,30\nThursday,10\n');
    let result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, 'Valid days: 4\nTotal minutes: 100\nAverage minutes: 25.0\nMost: Tuesday (40 minutes)\n');
    assert.equal(result.stderr, '');

    await writeFile(path, 'day,minutes\nMonday,0\nTuesday,20\nWednesday,20\nThursday,-1\nFriday,abc\n,3\n');
    result = run();
    assert.equal(result.status, 0);
    assert.equal(result.stdout, 'Valid days: 3\nTotal minutes: 40\nAverage minutes: 13.3\nMost: Tuesday (20 minutes)\n');
    assert.equal((result.stderr.match(/Skipped line/g) ?? []).length, 3);

    await writeFile(path, 'day,minutes\n');
    result = run();
    assert.equal(result.status, 0);
    assert.equal(result.stdout, 'No valid data to summarize.\n');

    for (const data of ['', 'day,pages\nMonday,20\n']) {
      await writeFile(path, data);
      result = run();
      assert.equal(result.status, 1);
      assert.match(result.stderr, /needs day and minutes columns/);
      assert.equal(result.stdout, '');
    }
    await rm(path);
    result = run();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Could not read the reading log/);
    assert.equal(result.stdout, '');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('Python and Java topic titles use the same clear names in plans and notes', async () => {
  const { curriculum, drafts } = await loadLibrary();
  for (const [id, minimum] of [['python', 35], ['java', 31]]) {
    const course = curriculum.find(item => item.id === id);
    assert.ok(course, id);
    const plans = course.modules.flatMap(module => module.lessons);
    assert.ok(plans.length >= minimum, id);
    for (const plan of plans) {
      const chapter = drafts.find(item => item.courseId === id && item.id === plan.id);
      assert.ok(chapter, plan.id);
      assert.equal(chapter.title, plan.title, plan.id);
    }
  }
  const titles = Object.fromEntries(drafts.map(item => [item.id, item.title]));
  assert.equal(titles['python-names-values-and-types'], 'Python Variables and Data Types');
  assert.equal(titles['python-decisions-and-comparisons'], 'Python If Statements and Comparisons');
  assert.equal(titles['java-jdk-compilation-and-execution'], 'How to Run a Java Program');
  assert.equal(titles['java-classes-and-constructors'], 'Java Classes and Constructors');
});
