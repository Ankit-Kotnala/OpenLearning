import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadLibrary } from '../scripts/library-data.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const requested = ['python', 'java', 'cpp', 'aws', 'system-design', 'oop', 'computer-networks', 'operating-systems'];
const originalSubjects = [...requested, 'dsa', 'sql', 'git-linux', 'web-development', 'security'];
const expandedSubjects = ['c', 'javascript-typescript', 'react', 'nodejs', 'rust', 'go', 'computer-architecture', 'compilers', 'containers-kubernetes', 'devops-observability', 'distributed-systems', 'data-engineering', 'machine-learning', 'generative-ai', 'software-testing', 'software-history'];

test('each requested subject has an actionable curriculum, original reading, a PDF, and references', async () => {
  const library = await loadLibrary();
  for (const id of requested) {
    assert.ok(library.curriculum.find(course => course.id === id), id);
    const chapters = library.drafts.filter(chapter => chapter.courseId === id);
    assert.ok(chapters.length >= 2, id + ' needs starter reading');
    for (const chapter of chapters) {
      const words = chapter.sections.flatMap(section => section.paragraphs).join(' ').split(/\s+/).length;
      assert.ok(words >= 300, chapter.id + ' is too thin for a chapter');
    }
    assert.ok(library.guides.some(guide => guide.courseId === id), id + ' needs a guide');
    assert.ok(library.resources.filter(resource => resource.courseIds.includes(id)).length >= 3, id + ' needs references');
  }
});

test('all 29 subject areas have reading, actionable lesson plans, references, and practice', async () => {
  const library = await loadLibrary();
  const subjects = [...originalSubjects, ...expandedSubjects];
  assert.equal(new Set(subjects).size, 29);
  assert.ok(library.drafts.length >= 40, 'keep at least 40 original starter chapters');
  assert.ok(library.questions.length >= 126, 'keep at least 126 practice questions');
  for (const id of subjects) {
    assert.ok(library.curriculum.some(course => course.id === id), id + ' needs a curriculum');
    assert.ok(library.drafts.some(chapter => chapter.courseId === id), id + ' needs readable starter material');
    const plans = library.plans.filter(plan => plan.courseId === id);
    assert.ok(plans.length >= 1, id + ' needs lesson plans');
    for (const plan of plans) {
      assert.ok(plan.objectives.length && plan.practice && plan.referenceUrls.length, plan.id + ' needs objectives, practice, and provenance');
    }
    assert.ok(library.resources.filter(resource => resource.courseIds.includes(id)).length >= 3, id + ' needs at least three references');
    const minimum = originalSubjects.includes(id) ? 6 : 3;
    assert.ok(library.questions.filter(question => question.courseId === id).length >= minimum, id + ' needs at least ' + minimum + ' practice questions');
  }
});

test('practice questions retain distinct options, explanations, primary reference links, and review status', async () => {
  const { questions } = await loadLibrary();
  assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
  assert.equal(new Set(questions.map(question => question.prompt)).size, questions.length);
  for (const question of questions) {
    assert.equal(question.options.length, 4, question.id);
    assert.equal(new Set(question.options.map(option => option.id)).size, 4, question.id);
    assert.equal(new Set(question.options.map(option => option.text)).size, 4, question.id);
    assert.ok(question.options.some(option => option.id === question.answerId), question.id);
    assert.ok(question.explanation.trim(), question.id + ' needs an explanation');
    assert.ok(question.references.length && question.references.every(reference => reference.label && new URL(reference.url).protocol === 'https:'), question.id + ' needs named HTTPS references');
    assert.equal(question.status, 'reviewed-draft', question.id);
  }
});

test('AI practice covers both subjects with reviewed questions and explanations', async () => {
  const { questions } = await loadLibrary();
  for (const subject of ['machine-learning', 'generative-ai']) {
    const items = questions.filter(question => question.courseId === subject);
    assert.ok(items.length >= 40, `${subject} needs a substantial practice set`);
    assert.ok(new Set(items.map(question => question.topic)).size >= 5, `${subject} should span multiple topics`);
    assert.ok(items.every(question => question.explanation && question.references.length), `${subject} needs explanations and references`);
  }
});

test('published courses have substantial practice across their related subjects', async () => {
  const { questions } = await loadLibrary();
  const minimum = { python: 175, java: 180, 'web-development': 40, 'javascript-typescript': 30, 'git-linux': 25, 'machine-learning': 60, 'generative-ai': 60 };
  for (const [subject, count] of Object.entries(minimum)) {
    assert.ok(questions.filter(question => question.courseId === subject).length >= count, `${subject} needs at least ${count} questions`);
  }
});

test('C++ covers every planned topic and provides a varied practice set', async () => {
  const library = await loadLibrary();
  const plans = library.plans.filter(plan => plan.courseId === 'cpp');
  const notes = new Set(library.drafts.filter(note => note.courseId === 'cpp').map(note => note.id));
  assert.equal(notes.size, 20);
  for (const plan of plans) assert.ok(notes.has(plan.id.slice('cpp:'.length)), `${plan.id} needs authored reading`);
  const questions = library.questions.filter(question => question.courseId === 'cpp');
  assert.ok(questions.length >= 100);
  assert.ok(new Set(questions.map(question => question.topic)).size >= 15);
});

test('AWS covers every planned topic and provides a varied practice set', async () => {
  const library = await loadLibrary();
  const plans = library.plans.filter(plan => plan.courseId === 'aws');
  const notes = new Set(library.drafts.filter(note => note.courseId === 'aws').map(note => note.id));
  assert.equal(notes.size, 20);
  for (const plan of plans) assert.ok(notes.has(plan.id.slice('aws:'.length)), `${plan.id} needs authored reading`);
  const questions = library.questions.filter(question => question.courseId === 'aws');
  assert.ok(questions.length >= 100);
  assert.ok(new Set(questions.map(question => question.topic)).size >= 15);
});

test('system design covers every planned topic and provides a varied practice set', async () => {
  const library = await loadLibrary();
  const plans = library.plans.filter(plan => plan.courseId === 'system-design');
  const notes = new Set(library.drafts.filter(note => note.courseId === 'system-design').map(note => note.id));
  assert.equal(notes.size, 20);
  for (const plan of plans) assert.ok(notes.has(plan.id.slice('system-design:'.length)), `${plan.id} needs authored reading`);
  const questions = library.questions.filter(question => question.courseId === 'system-design');
  assert.ok(questions.length >= 100);
  assert.ok(new Set(questions.map(question => question.topic)).size >= 15);
});

test('object-oriented design covers every planned topic and provides varied practice', async () => {
  const library = await loadLibrary();
  const plans = library.plans.filter(plan => plan.courseId === 'oop');
  const notes = new Set(library.drafts.filter(note => note.courseId === 'oop').map(note => note.id));
  assert.equal(notes.size, 18);
  for (const plan of plans) assert.ok(notes.has(plan.id.slice('oop:'.length)), `${plan.id} needs authored reading`);
  const questions = library.questions.filter(question => question.courseId === 'oop');
  assert.ok(questions.length >= 86);
  assert.ok(new Set(questions.map(question => question.topic)).size >= 18);
});

test('content mirror cleanup refuses to drop collections without explicit confirmation', () => {
  const env = { ...process.env };
  delete env.MONGODB_URI;
  const result = spawnSync(process.execPath, ['server/scripts/cleanup-content-mirrors.mjs', '--apply'], { cwd: root, env, encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Refusing to drop collections/);
  assert.doesNotMatch(result.stderr, /MONGODB_URI|mongodb\+srv:/);
});

test('invalid cleanup database settings fail without printing credentials', () => {
  const marker = 'private-test-credential';
  const result = spawnSync(process.execPath, ['server/scripts/cleanup-content-mirrors.mjs', '--apply', '--confirm-drop-learning-mirrors'], { cwd: root, env: { ...process.env, MONGODB_URI: 'invalid://' + marker }, encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.ok(!String(result.stdout + result.stderr).includes(marker));
  assert.equal(JSON.parse(result.stderr).status, 'failed');
});
