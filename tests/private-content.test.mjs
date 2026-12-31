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

test('public courses and a reviewed private release build without publishing review records', { timeout: 120000 }, async () => {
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
    assert.ok(menu.includes('Python programming foundations'));
    assert.ok(menu.includes('AI foundations &amp; applications'));
    const cppCard = cards.find(([, title]) => title === 'C++ programming foundations');
    assert.equal(cppCard?.[2], 'complete', 'C++ is available in the catalogue');
    const cppCourse = await readPage('paths/cpp-programming-foundations/index.html');
    const cppList = cppCourse.match(/data-path-slug="cpp-programming-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(cppList, 'C++ course exposes ordered progress');
    const cppSlugs = cppList[1].split(',');
    assert.equal(cppSlugs.length, 18);
    assert.equal(new Set(cppSlugs).size, cppSlugs.length);
    const cppTopicIds = new Set(publicTopics.filter(topic => topic.courseId === 'cpp').map(topic => topic.id));
    assert.equal(cppTopicIds.size, 20, 'all planned C++ topics are authored');
    for (const [index, id] of cppSlugs.entries()) {
      assert.ok(!cppTopicIds.has(id), `${id} is a distinct guided lesson`);
      assert.ok(cppCourse.includes(`/learn/${id}/`), `C++ course links ${id}`);
      const cppLesson = await readPage(`learn/${id}/index.html`);
      assert.ok(cppLesson.includes(`data-lesson-slug="${id}"`));
      assert.ok(cppLesson.includes('data-answer-choice='), `${id} needs a check`);
      assert.ok(cppLesson.includes('data-show-hint='), `${id} needs hints`);
      assert.ok(cppLesson.includes('data-toggle-solution'), `${id} needs a worked answer`);
      assert.ok(cppLesson.includes('/practice/?subject=cpp'));
      assert.ok(cppLesson.includes('/topics/cpp/'));
      if (index < cppSlugs.length - 1) assert.ok(cppLesson.includes(`/learn/${cppSlugs[index + 1]}/`));
      else assert.ok(cppLesson.includes('/projects/cpp-text-index/'));
    }
    for (const id of cppTopicIds) assert.ok((await readPage(`topics/cpp/${id}/index.html`)).includes('exercise'), `${id} has a rendered topic`);
    assert.ok((await readPage('topics/cpp/index.html')).includes('/paths/cpp-programming-foundations/'));
    const cppProject = await readPage('projects/cpp-text-index/index.html');
    assert.ok(cppProject.includes('data-project-status="complete"'));
    assert.ok(cppProject.includes('/examples/cpp/text-index.cpp'));
    assert.ok(cppProject.includes('hello: 2'));
    const awsCard = cards.find(([, title]) => title === 'AWS cloud foundations');
    assert.equal(awsCard?.[2], 'complete', 'AWS is available in the catalogue');
    const awsCourse = await readPage('paths/aws-cloud-foundations/index.html');
    const awsList = awsCourse.match(/data-path-slug="aws-cloud-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(awsList, 'AWS course exposes ordered progress');
    const awsSlugs = awsList[1].split(',');
    assert.equal(awsSlugs.length, 21);
    assert.equal(new Set(awsSlugs).size, awsSlugs.length);
    const awsTopicIds = new Set(publicTopics.filter(topic => topic.courseId === 'aws').map(topic => topic.id));
    assert.equal(awsTopicIds.size, 20, 'all planned AWS topics are authored');
    for (const [index, id] of awsSlugs.entries()) {
      assert.ok(!awsTopicIds.has(id), `${id} is a distinct guided lesson`);
      assert.ok(awsCourse.includes(`/learn/${id}/`), `AWS course links ${id}`);
      const awsLesson = await readPage(`learn/${id}/index.html`);
      assert.ok(awsLesson.includes(`data-lesson-slug="${id}"`));
      assert.ok(awsLesson.includes('data-answer-choice='), `${id} needs a check`);
      assert.ok(awsLesson.includes('data-show-hint='), `${id} needs hints`);
      assert.ok(awsLesson.includes('data-toggle-solution'), `${id} needs a worked answer`);
      assert.ok(awsLesson.includes('/practice/?subject=aws'));
      assert.ok(awsLesson.includes('/topics/aws/'));
      if (index < awsSlugs.length - 1) assert.ok(awsLesson.includes(`/learn/${awsSlugs[index + 1]}/`));
      else assert.ok(awsLesson.includes('/projects/aws-architecture-review/'));
    }
    for (const id of awsTopicIds) assert.ok((await readPage(`topics/aws/${id}/index.html`)).includes('exercise'), `${id} has a rendered topic`);
    assert.ok((await readPage('topics/aws/index.html')).includes('/paths/aws-cloud-foundations/'));
    const awsProject = await readPage('projects/aws-architecture-review/index.html');
    assert.ok(awsProject.includes('data-project-status="complete"'));
    assert.ok(awsProject.includes('/examples/aws/estimate-cost.py'));
    assert.ok(awsProject.includes('Illustrative total: 2.75'));
    const systemCard = cards.find(([, title]) => title === 'System design foundations');
    assert.equal(systemCard?.[2], 'complete', 'system design is available in the catalogue');
    const systemCourse = await readPage('paths/system-design-foundations/index.html');
    const systemList = systemCourse.match(/data-path-slug="system-design-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(systemList, 'system design course exposes ordered progress');
    const systemSlugs = systemList[1].split(',');
    assert.equal(systemSlugs.length, 22);
    assert.equal(new Set(systemSlugs).size, systemSlugs.length);
    const systemTopicIds = new Set(publicTopics.filter(topic => topic.courseId === 'system-design').map(topic => topic.id));
    assert.equal(systemTopicIds.size, 20, 'all planned system design topics are authored');
    for (const [index, id] of systemSlugs.entries()) {
      assert.ok(!systemTopicIds.has(id), `${id} is a distinct guided lesson`);
      assert.ok(systemCourse.includes(`/learn/${id}/`), `system design course links ${id}`);
      const lesson = await readPage(`learn/${id}/index.html`);
      assert.ok(lesson.includes(`data-lesson-slug="${id}"`));
      assert.ok(lesson.includes('data-answer-choice='), `${id} needs a check`);
      assert.ok(lesson.includes('data-show-hint='), `${id} needs hints`);
      assert.ok(lesson.includes('data-toggle-solution'), `${id} needs a worked answer`);
      assert.ok(lesson.includes('/practice/?subject=system-design'));
      assert.ok(lesson.includes('/topics/system-design/'));
      if (index < systemSlugs.length - 1) assert.ok(lesson.includes(`/learn/${systemSlugs[index + 1]}/`));
      else assert.ok(lesson.includes('/projects/system-design-reading-list/'));
    }
    for (const id of systemTopicIds) assert.ok((await readPage(`topics/system-design/${id}/index.html`)).includes('exercise'), `${id} has a rendered topic`);
    assert.ok((await readPage('topics/system-design/index.html')).includes('/paths/system-design-foundations/'));
    const systemProject = await readPage('projects/system-design-reading-list/index.html');
    assert.ok(systemProject.includes('data-project-status="complete"'));
    assert.ok(systemProject.includes('/examples/system-design/capacity-plan.py'));
    assert.ok(systemProject.includes('steady: 20.00 average in flight'));
    const oopCard = cards.find(([, title]) => title === 'Object-oriented design foundations');
    assert.equal(oopCard?.[2], 'complete', 'object-oriented design is available in the catalogue');
    const oopCourse = await readPage('paths/object-oriented-design-foundations/index.html');
    const oopList = oopCourse.match(/data-path-slug="object-oriented-design-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(oopList, 'object-oriented design exposes ordered progress');
    const oopSlugs = oopList[1].split(',');
    assert.equal(oopSlugs.length, 18);
    assert.equal(new Set(oopSlugs).size, oopSlugs.length);
    const oopTopicIds = new Set(publicTopics.filter(topic => topic.courseId === 'oop').map(topic => topic.id));
    assert.equal(oopTopicIds.size, 18, 'all planned object-oriented design topics are authored');
    for (const [index, id] of oopSlugs.entries()) {
      assert.ok(!oopTopicIds.has(id), `${id} is a distinct guided lesson`);
      assert.ok(oopCourse.includes(`/learn/${id}/`));
      const lesson = await readPage(`learn/${id}/index.html`);
      assert.ok(lesson.includes(`data-lesson-slug="${id}"`));
      assert.ok(lesson.includes('data-answer-choice='));
      assert.ok(lesson.includes('data-show-hint='));
      assert.ok(lesson.includes('data-toggle-solution'));
      assert.ok(lesson.includes('/practice/?subject=oop'));
      assert.ok(lesson.includes('/topics/oop/'));
      if (index < oopSlugs.length - 1) assert.ok(lesson.includes(`/learn/${oopSlugs[index + 1]}/`));
      else assert.ok(lesson.includes('/projects/oop-lending-model/'));
    }
    for (const id of oopTopicIds) assert.ok((await readPage(`topics/oop/${id}/index.html`)).includes('exercise'), `${id} has a rendered topic`);
    assert.ok((await readPage('topics/oop/index.html')).includes('/paths/object-oriented-design-foundations/'));
    const oopProject = await readPage('projects/oop-lending-model/index.html');
    assert.ok(oopProject.includes('data-project-status="complete"'));
    assert.ok(oopProject.includes('/examples/oop/lending.py'));
    assert.ok(oopProject.includes('C-1 due 2026-01-15'));
    const webCourse = await readPage('paths/build-your-first-web-app/index.html');
    const webList = webCourse.match(/data-path-slug="build-your-first-web-app"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(webList, 'web course exposes lessons for progress');
    const webSlugs = webList[1].split(',');
    assert.equal(webSlugs.length, 14);
    for (const id of webSlugs) {
      const webLesson = await readPage(`learn/${id}/index.html`);
      assert.ok(webCourse.includes(`/learn/${id}/`), `web course links ${id}`);
      assert.ok(webLesson.includes('data-answer-choice='), `${id} needs a check`);
      assert.ok(webLesson.includes('data-toggle-solution'), `${id} needs a worked answer`);
      assert.ok(webLesson.includes('/practice/?subject=web-development'), `${id} needs practice links`);
    }
    const aiCard = cards.find(([, title]) => title === 'AI foundations &amp; applications');
    assert.equal(aiCard?.[2], 'complete', 'AI foundations is available in the catalogue');
    const aiCourse = await readPage('paths/ai-foundations-and-applications/index.html');
    const aiList = aiCourse.match(/data-path-slug="ai-foundations-and-applications"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(aiList, 'AI course exposes ordered lessons for progress tracking');
    const aiSlugs = aiList[1].split(',');
    assert.equal(aiSlugs.length, 31);
    assert.equal(new Set(aiSlugs).size, aiSlugs.length);
    const aiAnswerPositions = new Set();
    for (const [index, id] of aiSlugs.entries()) {
      assert.ok(aiCourse.includes(`/learn/${id}/`), `AI course must link ${id}`);
      const aiLesson = await readPage(`learn/${id}/index.html`);
      assert.ok(aiLesson.includes(`data-lesson-slug="${id}"`), id);
      assert.ok(aiLesson.includes('data-answer-choice='), `${id} needs a knowledge check`);
      const answerPosition = aiLesson.match(/data-answer-index="(\d+)"/);
      assert.ok(answerPosition, `${id} must expose its answer for the interactive check`);
      aiAnswerPositions.add(answerPosition[1]);
      assert.ok(aiLesson.includes('data-show-hint='), `${id} needs exercise hints`);
      assert.ok(aiLesson.includes('data-toggle-solution'), `${id} needs a worked answer`);
      assert.ok(aiLesson.includes('id="lesson-references-heading"'), `${id} needs visible references`);
      assert.ok(aiLesson.includes('/practice/?subject=machine-learning'), `${id} needs ML practice`);
      assert.ok(aiLesson.includes('/practice/?subject=generative-ai'), `${id} needs generative AI practice`);
      if (index < aiSlugs.length - 1) assert.ok(aiLesson.includes(`/learn/${aiSlugs[index + 1]}/`), `${id} needs next lesson navigation`);
      else assert.ok(aiLesson.includes('/projects/ai-feature-map-preview/'), 'last AI lesson links to the project');
    }
    assert.equal(aiAnswerPositions.size, 3, 'correct answers vary across the available positions');
    const modelLesson = await readPage('learn/ai-build-first-model/index.html');
    assert.ok(modelLesson.includes('Model accuracy: 2/3'));
    assert.ok(modelLesson.includes('Always-short baseline: 2/3'));
    assert.ok(modelLesson.includes('/examples/ai/first-classifier.py'));
    const aiProject = await readPage('projects/ai-feature-map-preview/index.html');
    assert.ok(aiProject.includes('data-project-status="complete"'));
    assert.ok(aiProject.includes('Agreement: 60.0%'));
    assert.ok(aiProject.includes('/examples/ai/evaluate-answers.py'));
    assert.ok((await readPage('topics/machine-learning/index.html')).includes('/paths/ai-foundations-and-applications/'));
    assert.ok((await readPage('topics/generative-ai/index.html')).includes('/paths/ai-foundations-and-applications/'));
    function checkWalkthrough(html, id) {
      assert.equal(html.match(/<figure [^>]*data-trace\b/g)?.length, 1, `${id} has one visual walkthrough`);
      assert.ok(html.includes('href="#lesson-walkthrough"') && html.includes('id="lesson-walkthrough"'), id);
      assert.ok(html.match(/data-frame\b/g)?.length >= 3, `${id} includes all steps in the HTML`);
      for (const control of ['data-play', 'data-next', 'data-back', 'aria-label="Walkthrough step"']) {
        assert.ok(html.includes(control), `${id} needs ${control}`);
      }
    }
    const pythonCard = cards.find(([, title]) => title === 'Python programming foundations');
    assert.equal(pythonCard?.[2], 'complete', 'Python is available in the course catalogue');
    const pythonCourse = await readPage('paths/python-and-data-foundations/index.html');
    const pythonList = pythonCourse.match(/data-path-slug="python-and-data-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(pythonList, 'Python course exposes its ordered lessons for progress tracking');
    const pythonSlugs = pythonList[1].split(',');
    assert.equal(new Set(pythonSlugs).size, pythonSlugs.length, 'Python lesson URLs are unique');
    assert.ok(pythonSlugs.length >= 43, 'Python includes the separate collection, class and data format labs');
    for (const [first, second] of [
      ['python-lists', 'python-loops-and-accumulation'],
      ['python-dictionaries', 'python-pattern-matching'],
      ['python-classes-basics', 'python-classes-and-data-models'],
      ['python-iterators-and-generators', 'python-generators-and-iteration'],
      ['python-reading-csv', 'python-csv-and-json-data'],
      ['python-reading-json', 'python-csv-and-json-data'],
    ]) {
      assert.ok(pythonSlugs.includes(first) && pythonSlugs.indexOf(first) < pythonSlugs.indexOf(second), first);
    }
    for (const topic of publicTopics.filter(topic => topic.courseId === 'python' && topic.course)) {
      assert.ok(pythonSlugs.includes(topic.id), topic.id);
    }
    const firstProgram = await readPage('learn/python-run-your-first-program/index.html');
    const walkthrough = firstProgram.match(/<ol class="study-note-list">([\s\S]*?)<\/ol>/)?.[1];
    assert.ok(walkthrough?.includes('data-glossary-trigger'), 'glossary help is available inside numbered steps');
    assert.ok(walkthrough.includes('<code>print</code>'), 'code in a step stays literal');
    const typeHints = await readPage('learn/python-type-hints-and-readable-contracts/index.html');
    assert.match(typeHints, /<ul class="study-note-list">[\s\S]*?<code>int \| None<\/code>/);
    assert.ok((await readPage('search/index.html')).includes('score: int | none'), 'search keeps code from list items');
    for (const id of pythonSlugs) {
      assert.ok(pythonCourse.includes(`/learn/${id}/`), `Python course must link ${id}`);
      const pythonLesson = await readPage(`learn/${id}/index.html`);
      checkWalkthrough(pythonLesson, id);
      assert.ok(pythonLesson.includes(`data-lesson-slug="${id}"`), id);
      assert.ok(pythonLesson.includes('/practice/?subject=python'), `Python practice link for ${id}`);
      assert.ok(pythonLesson.includes('data-answer-choice='), `${id} includes a knowledge check`);
      assert.ok(pythonLesson.includes('data-show-hint='), `${id} includes exercise hints`);
      assert.ok(pythonLesson.includes('One possible answer') && pythonLesson.includes('Expected output'), id);
      const chapter = publicTopics.find(topic => topic.id === id && topic.courseId === 'python');
      if (chapter) {
        assert.ok(pythonLesson.includes('/content-library/lesson-drafts.json'), `${id} edit link`);
        const topic = await readPage(`topics/python/${id}/index.html`);
        assert.ok(topic.includes('exercise'), `${id} also has its standalone topic`);
        const extra = chapter.course.sections.find(section => typeof section !== 'string');
        assert.ok(extra && pythonLesson.includes(extra.heading), `${id} renders guided reading`);
        assert.ok(!topic.includes(extra.heading), `${id} keeps the topic independent`);
        assert.equal(pythonLesson.includes('data-python-editor'), chapter.course.exercise.format === 'code', id);
      }
    }
    assert.ok(pythonCourse.includes('/projects/data-story-preview/'));
    const pythonProject = await readPage('projects/data-story-preview/index.html');
    assert.ok(pythonProject.includes('data-project-status="complete"'));
    assert.ok(pythonProject.includes('How to build it'));
    assert.ok(pythonProject.includes('Valid days: 4'));
    assert.ok(pythonProject.includes('/examples/python/reading-log.py'));
    assert.ok((await readPage('topics/python/python-names-values-and-types/index.html')).includes('Variables and Data Types'));
    assert.ok((await readPage('topics/java/java-classes-and-constructors/index.html')).includes('Java Classes and Constructors'));
    const javaCourse = await readPage('paths/java-programming-foundations/index.html');
    const javaList = javaCourse.match(/data-path-slug="java-programming-foundations"[^>]*data-lesson-slugs="([^"]+)"/);
    assert.ok(javaList, 'Java course exposes its ordered lessons for progress tracking');
    const javaSlugs = javaList[1].split(',');
    assert.equal(new Set(javaSlugs).size, javaSlugs.length, 'Java lesson URLs are unique');
    const javaTopics = curriculum.find(course => course.id === 'java').modules.flatMap(module => module.lessons);
    for (const { id } of javaTopics) assert.ok(javaSlugs.includes(id), id);
    for (const [first, second] of [
      ['java-conditions-and-operators', 'java-control-flow-and-methods'],
      ['java-console-input', 'java-arrays-and-strings'],
      ['java-methods-and-recursion', 'java-array-algorithms'],
      ['java-generics-and-type-safety', 'java-stacks-and-queues'],
      ['java-functional-interfaces', 'java-streams-and-lambdas'],
      ['java-file-backed-loans', 'java-mini-project-library-tracker'],
    ]) {
      assert.ok(javaSlugs.includes(first) && javaSlugs.indexOf(first) < javaSlugs.indexOf(second), first);
    }
    for (const id of javaSlugs) {
      assert.ok(javaCourse.includes(`/learn/${id}/`), `course must link ${id}`);
      const javaLesson = await readPage(`learn/${id}/index.html`);
      checkWalkthrough(javaLesson, id);
      assert.ok(javaLesson.includes('java-programming-foundations'), id);
      if (javaTopics.some(topic => topic.id === id)) {
        assert.ok(javaLesson.includes(`/topics/java/${id}/`), `standalone topic link for ${id}`);
        const chapter = publicTopics.find(topic => topic.id === id);
        const extra = chapter.course.sections.find(section => typeof section !== 'string');
        assert.ok(javaLesson.includes(extra.heading), `${id} renders guided reading`);
        const topic = await readPage(`topics/java/${id}/index.html`);
        assert.ok(!topic.includes(extra.heading), `${id} keeps the topic independent`);
      } else {
        assert.ok(javaLesson.includes('/topics/java/'), id);
        assert.ok(javaLesson.includes(`/src/content/lessons/${id}.ts`), id);
      }
      assert.ok(javaLesson.includes('One possible answer · Practice.java') && javaLesson.includes('Expected output'), id);
      assert.ok(!javaLesson.includes('data-python-editor'), id);
      assert.ok(javaLesson.includes('data-answer-choice='), `${id} needs a knowledge check`);
      assert.ok(javaLesson.includes('data-show-hint='), `${id} needs exercise hints`);
      assert.ok(javaLesson.includes('/practice/?subject=java'), `Java practice link for ${id}`);
    }
    const javaIntro = await readPage('learn/java-jdk-compilation-and-execution/index.html');
    assert.match(javaIntro, /data-glossary-trigger[^>]*>JDK<\/button>/);
    for (const id of ['java-build-tools-and-dependencies', 'java-database-access-with-jdbc']) {
      const lab = await readPage(`learn/${id}/index.html`);
      for (const file of ['pom.xml', 'src/main/java/library/Loans.java', 'src/test/java/library/LoansTest.java']) {
        assert.ok(lab.includes(`/examples/java/loans/${file}`), file);
        assert.ok((await readPage(`examples/java/loans/${file}`)).length > 0, file);
      }
    }
    assert.match(javaCourse, /\/projects\/java-library-tracker\//);
    const javaProject = await readPage('projects/java-library-tracker/index.html');
    assert.match(javaProject, /library tracker/i);
    assert.ok(javaProject.includes('/examples/java/LibraryTracker.java'));
    assert.ok(javaProject.includes('Borrowed: B1 - Clean Code'));
    const webProject = await readPage('projects/personal-homepage/index.html');
    assert.ok(webProject.includes('/examples/web/index.html'));
    assert.ok(webProject.includes('How to build it'));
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
