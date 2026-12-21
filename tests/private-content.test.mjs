import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm, writeFile, symlink, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadPrivateRelease, validatePrivateRelease } from '../scripts/private-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const curriculum = (await readJson('../content-library/curriculum.json')).courses;
const publicTopics = (await readJson('../content-library/lesson-drafts.json')).lessons;
const fixture = await readJson('./fixtures/private-release.json');
const copy = () => structuredClone(fixture);

test('private releases publish approved content without private review details', () => {
  const output = validatePrivateRelease(copy(), curriculum, publicTopics);
  assert.equal(output.topics.length, 1);
  assert.equal(output.lessons.length, 1);
  assert.equal(output.courses.length, 1);
  assert.equal(output.projects.length, 1);
  assert.equal(output.questions.length, 1);
  assert.equal(output.guides.length, 1);
  assert.equal(output.topics[0].publication.rightsNotice, 'Example notice: reuse requires permission.');
  assert.ok(!JSON.stringify(output).includes('private-reviewer-fixture-marker'));
});

test('private releases reject missing approval, invalid rights, unsupported fields and public collisions', () => {
  for (const mutate of [
    item => { item.topics[0].publication.approved = false; },
    item => { item.lessons[0].publication.rightsCleared = false; },
    item => { item.questions[0].publication.rightsNotice = ''; },
    item => { item.topics[0].draftNotes = 'unreviewed secret'; },
    item => { item.topics[0].id = publicTopics[0].id; },
    item => { item.questions[0].answerId = 'missing'; },
    item => { item.topics[0].references[0].url = 'javascript:alert(1)'; },
  ]) {
    const item = copy(); mutate(item);
    assert.throws(() => validatePrivateRelease(item, curriculum, publicTopics));
  }
});

test('production fails closed if a release is missing, and rejects symlink release files', async () => {
  assert.throws(() => loadPrivateRelease({ env: { OPENLEARNING_REQUIRE_PRIVATE_RELEASE: '1' }, curriculum, publicTopics }), /production needs an approved release/);
  assert.throws(() => loadPrivateRelease({ env: { WORKERS_CI: '1', WORKERS_CI_BRANCH: 'main' }, curriculum, publicTopics }), /protected production workflow/);
  assert.deepEqual(loadPrivateRelease({ env: {}, curriculum, publicTopics }), { topics: [], lessons: [], courses: [], projects: [], questions: [], guides: [] });
  assert.throws(() => loadPrivateRelease({ env: { OPENLEARNING_PRIVATE_RELEASE: join(root, 'tests/fixtures/private-release.json') }, curriculum, publicTopics }), /outside the public repository/);
  const tmp = await mkdtemp(join(tmpdir(), 'ol-release-check-'));
  try {
    const original = join(tmp, 'release.json'), link = join(tmp, 'link.json');
    await writeFile(original, JSON.stringify(fixture));
    await symlink(original, link);
    assert.throws(() => loadPrivateRelease({ env: { OPENLEARNING_PRIVATE_RELEASE: link }, curriculum, publicTopics }), /regular file/);
  } finally { await rm(tmp, { recursive: true, force: true }); }
});

async function filesBelow(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => entry.isDirectory() ? filesBelow(join(dir, entry.name)) : [join(dir, entry.name)]));
  return nested.flat();
}

test('a reviewed private release and Java course build without publishing review records', { timeout: 120000 }, async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'ol-private-build-'));
  try {
    const release = join(tmp, 'release.json'), out = join(tmp, 'site');
    await writeFile(release, JSON.stringify(fixture));
    const env = { ...process.env, OPENLEARNING_PRIVATE_RELEASE: release, OPENLEARNING_REQUIRE_PRIVATE_RELEASE: '1' };
    delete env.WORKERS_CI;
    const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', out], { cwd: root, env, encoding: 'utf8', timeout: 90000, maxBuffer: 4 * 1024 * 1024 });
    assert.equal(build.status, 0, (build.stderr || build.stdout).slice(-4000));
    const readPage = path => readFile(join(out, path), 'utf8');
    // Both public and private routes share one build: parallel Astro builds in
    // the same checkout would otherwise race over .astro/.prerender.
    const coursesPage = await readPage('paths/index.html');
    assert.match(coursesPage, /href="\/paths\/java-programming-foundations\/"/);
    const menu = coursesPage.split('id="nav-panel-courses"')[1]?.split('</section>')[0];
    assert.ok(menu, 'course navigation menu is rendered');
    const cards = [...coursesPage.matchAll(/<article class="path-card[^>]* data-title="([^"]+)"[^>]* data-status="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    const menuEntries = [...menu.matchAll(/<(a|div) class="nav-flyout-link(?: nav-flyout-link-unavailable)?"(?: href="([^"]+)")?><span class="nav-flyout-link-copy"><strong>(.*?)<\/strong><small>(.*?)<\/small>/g)];
    assert.ok(cards.length >= 4, 'the course catalogue includes the public courses');
    assert.equal(menuEntries.length, cards.length, 'every course appears in the navigation');
    assert.ok(menu.includes(`Browse all ${cards.length} courses`));
    for (const [, title, status, card] of cards) {
      const entry = menuEntries.find(([, , , name]) => name === title);
      assert.ok(entry, `navigation is missing ${title}`);
      if (status === 'complete') {
        assert.equal(entry[1], 'a', `${title} should link to its course`);
        assert.ok(entry[2] && card.includes(`href="${entry[2]}"`), `${title} should link to the same page as its card`);
      } else {
        assert.equal(entry[1], 'div', `${title} should not link to an unavailable page`);
        assert.equal(entry[4], 'Coming soon', `${title} should show its availability`);
      }
    }
    assert.ok(menu.includes('Python and data foundations'));
    assert.ok(menu.includes('AI foundations &amp; applications'));
    const javaCourse = await readPage('paths/java-programming-foundations/index.html');
    const javaLessons = curriculum.find(course => course.id === 'java').modules.flatMap(module => module.lessons);
    for (const { id } of javaLessons) {
      assert.ok(javaCourse.includes(`/learn/${id}/`), `course must link ${id}`);
      const javaLesson = await readPage(`learn/${id}/index.html`);
      assert.ok(javaLesson.includes('java-programming-foundations'), id);
      assert.ok(javaLesson.includes(`/topics/java/${id}/`), `standalone topic link for ${id}`);
      assert.ok(javaLesson.includes('/practice/?subject=java'), `Java practice link for ${id}`);
    }
    assert.match(javaCourse, /\/projects\/java-library-tracker\//);
    assert.match(await readPage('projects/java-library-tracker/index.html'), /library tracker/i);
    assert.match(await readPage('topics/java/index.html'), /\/paths\/java-programming-foundations\//);
    assert.match(await readPage('practice/index.html'), /Java/);
    const topic = await readPage('topics/python/example-private-topic/index.html');
    assert.match(topic, /Example private topic/);
    assert.match(topic, /Example notice: reuse requires permission/);
    assert.match(topic, /Suggest an improvement/);
    const lesson = await readPage('learn/example-private-lesson/index.html');
    assert.match(lesson, /Example lesson notice/);
    assert.match(lesson, /Suggest an improvement/);
    assert.doesNotMatch(lesson, /\/edit\/main\/src\/content\/lessons\/example-private-lesson/);
    assert.match(await readPage('paths/example-private-course/index.html'), /Example private lesson/);
    assert.match(await readPage('projects/example-private-project/index.html'), /Example project notice/);
    const guide = await readPage('study-guides/example-private-guide/index.html');
    assert.match(guide, /Example guide notice/);
    assert.match(guide, /Example private guide/);
    assert.match(await readPage('study-guides/index.html'), /example-private-guide/);
    assert.match(await readPage('practice/index.html'), /example-private-question/);
    assert.match(await readPage('sitemap.xml'), /example-private-topic/);
    for (const file of await filesBelow(out)) {
      if (!/\.(?:html|js|json|xml|txt|css)$/.test(file)) continue;
      const content = await readFile(file, 'utf8');
      assert.ok(!content.includes('private-reviewer-fixture-marker'), `private review detail leaked into ${file}`);
      if (file.endsWith('.js')) assert.ok(!content.includes('This is public example content used by automated checks.'), `full topic was bundled into JavaScript: ${file}`);
    }
  } finally { await rm(tmp, { recursive: true, force: true }); }
});
