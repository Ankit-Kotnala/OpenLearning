import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });


// One-time approval for the Java course in PR #60. The exception applies only
// to this base and these exact source files; later additions remain guarded.
const approvedJavaRelease = {
  base: '85c854455233fd53648ea4af4a7777ac30c44086',
  files: {
    'content-library/lesson-drafts.json': '5c89f948395eec4baa10b87e71f9c2f461f0fe261c4004044930f11ea5118891',
    'content-library/question-expansions.json': '54f033a8b5e42194647273903d7239ece776af037aad136f45c9cd3f117023c5',
    'src/data/learning.ts': '2bcf6376657c5b9967d6f5c870b297c1057f4c1554cb1912f2aa91e18fb203ed',
  },
  allowed: [
    ...[
      'java-arrays-and-strings', 'java-encapsulation-and-validation',
      'java-interfaces-and-polymorphism', 'java-inheritance-and-composition',
      'java-lists-sets-and-maps', 'java-generics-and-type-safety',
      'java-exceptions-and-resource-handling', 'java-streams-and-lambdas',
      'java-packages-and-project-structure', 'java-testing-and-debugging',
      'java-concurrency-foundations', 'java-mini-project-library-tracker',
      'java-records-and-immutable-data', 'java-database-access-with-jdbc',
      'java-jvm-observation', 'java-files-and-text-io', 'java-date-time-and-zones',
      'java-enums-and-switch', 'java-equality-and-hashing', 'java-http-client',
      'java-build-tools-and-dependencies', 'java-decimal-precision',
      'java-regular-expressions', 'java-optional-and-null',
      'java-executors-and-futures', 'java-modules-and-annotations',
    ].map(id => `new public lessons record: ${id}`),
    'new public course or project: java-programming-foundations',
    'new public course or project: java-library-tracker',
    'new public practice questions for java',
  ],
};

// One-time approval for the six new guided Python lessons in this release.
// Each file is pinned; new notes, questions, or other files remain guarded.
const approvedPythonRelease = {
  base: 'a1b323e4335195084b58e5bbddbfa531f0d53ca7',
  files: {
    'src/content/lessons/python-sets-basics.ts': 'c3f896c75a29e02f5e0a40c62b88813dd617f6ddbf24d7314230b58580804406',
    'src/content/lessons/python-classes-basics.ts': '36ac37470a87684c9ebf224c4eb89dee50742f880baea2a0794004e46ed81600',
    'src/content/lessons/python-reading-csv.ts': 'e39bf14715d3bd29c47a7399671aca03683cca45c14a35ed8252e70789efcbb8',
    'src/content/lessons/python-reading-json.ts': '22700001400d88ce56f6d407b73e49d4842efc390b987af2648d5cee049633bc',
    'src/content/lessons/python-unit-testing.ts': '316bc662ea56da7cf441b35ea54a0b6a2a18d530438432bd57ac1da5d54f374e',
    'src/content/lessons/python-command-line-arguments.ts': '86c52604df4f5924909dc73ba2a202edcfe21c61ec35a0247f50d4a79305b810',
  },
  allowed: [
    'python-sets-basics', 'python-classes-basics', 'python-reading-csv',
    'python-reading-json', 'python-unit-testing', 'python-command-line-arguments',
  ].map(id => `new public content file: src/content/lessons/${id}.ts`),
};

// One-time approval for the AI foundations course and its two practice sets.
// The base and exact reviewed files are pinned; unrelated additions remain guarded.
const approvedAiRelease = {
  base: '557d58e7dea2747b94329d87280f656030ac87a2',
  files: {
    'content-library/question-expansions.json': '6bf0bc87d2492d9c0a517aba5150f4c8fce1b7c34dfafaafa94c7298ddd2d317',
    'src/components/LessonExperience.astro': '66a4e525e873db0f4d80f4ace933256393f0eb33c66d922011c77d6028dc68ff',
    'src/data/learning.ts': 'af5d1cd06a94ad692db9ea38d24f2130faf1c4a4d4ab615d5ff05e4abb1550c4',
    'src/content/lessons/what-ai-can-and-cannot-do.ts': '3bf8d70cb13dba78145562fa590198528d21f43cd6e8d442b85ea7d3d5e8f4a9',
    'public/examples/ai/evaluate-answers.py': 'fb0a6b8097e303c16e3bc10a5fa498832feab0e8b60d8a4269d47fefa45de49b',
    'public/examples/ai/first-classifier.py': '466a791c0132dc140da391cb18f6e961c4891a2905efd06221ce03c23a899f1c',
    'src/content/lessons/ai-baselines-and-training.ts': '453bb72d53fc06dc1b81bcab095862764da9aea459b703f397f19b458f1ed1da',
    'src/content/lessons/ai-bias-and-fairness.ts': 'f10a04e8886988b4fc0f681e5a673272ffe3fc9db8361cc76ace4b4a8aebeb5e',
    'src/content/lessons/ai-build-first-model.ts': 'b5e93fa1d8cbb7085bfd02db4f4cb099a3fc29b1af2a4ca72ca562f274edbb42',
    'src/content/lessons/ai-checking-answers.ts': 'f27d929f676ce8c59a7383c530815243656e75838dd9f0372d6ec2ffe58fe318',
    'src/content/lessons/ai-classification-metrics.ts': 'a560dd59cc40123453dc50b12773e8aef1fa74a9ca3089974d9cd933c1ef5688',
    'src/content/lessons/ai-data-and-features.ts': '22c65725d656b65914ebd1ff2bb00ee91e76319162e8db5a5944e0e581617e9a',
    'src/content/lessons/ai-define-the-problem.ts': '48b3847ef8558f56bcd3dd1ab654f87ff43c82aedc5543672b7348d00a197ca5',
    'src/content/lessons/ai-evaluation-and-monitoring.ts': '4006a3f21c42b5b66222ee6a67e98c60d6cd9724403289f6eea112e7b89c7986',
    'src/content/lessons/ai-language-models-and-tokens.ts': '228aceb4cfdf608f780249da4e2377e2204dc63a5f285ede42f6b070d43621ab',
    'src/content/lessons/ai-ml-task-types.ts': '69c6865a43e4a80b828a9a5aa297842402b5d6110ecec421ebea8dbee6313d3e',
    'src/content/lessons/ai-neural-networks.ts': '1f5721d44161e7ce58852632bc47866054226250da57b791b1371cc07b98cd8b',
    'src/content/lessons/ai-privacy-and-responsibility.ts': '8b1305423039e7d230c628478eb00873b5aa7e7fad8069e88850d7048c5870ce',
    'src/content/lessons/ai-prompting-basics.ts': '0dc28e7d24f69f83c563d96043c7beacc2dfee72ef71f2ee8b6dcee3e37daaa6',
    'src/content/lessons/ai-retrieval-and-citations.ts': 'bfc0bc1ef58176400e371755faefd467d73d08a805d5e716ec5af8b43bd01abb',
    'src/content/lessons/ai-safety-and-tool-use.ts': '7d2ff1ea9f4b3e894a4181711a230583804cebd1097642f26757086163c0bd36',
    'src/content/lessons/ai-split-data.ts': 'd02eb91e9a1967b2a588dc35c209066fa4daa601c84e8db20b2a7ac8b21031b4',
    'src/content/lessons/ai-structured-outputs.ts': '85a38dadcb7458b4ae266a81ca92fc15549a74f5a726d291498f6e5d2bac08fa',
    'src/content/lessons/ai-types-of-learning.ts': 'b231d94ebbc43ee378b5c44aa3fb426d01e7175385ccf734b5491062ad6b56be',
  },
  allowed: [
    ...[
      'ai-baselines-and-training', 'ai-bias-and-fairness', 'ai-build-first-model',
      'ai-checking-answers', 'ai-classification-metrics', 'ai-data-and-features',
      'ai-define-the-problem', 'ai-evaluation-and-monitoring', 'ai-language-models-and-tokens',
      'ai-ml-task-types', 'ai-neural-networks', 'ai-privacy-and-responsibility',
      'ai-prompting-basics', 'ai-retrieval-and-citations', 'ai-safety-and-tool-use',
      'ai-split-data', 'ai-structured-outputs', 'ai-types-of-learning'
    ].map(id => `new public content file: src/content/lessons/${id}.ts`),
    'new public practice questions for machine-learning',
    'new public practice questions for generative-ai',
  ],
};

// The optional manifest allows regression tests to exercise the same logic
// against isolated fixture files, without changing the production approval.
export function filterApprovedPublicAdditions(problems, base, cwd, approval) {
  const release = approval ?? [approvedJavaRelease, approvedPythonRelease, approvedAiRelease].find(item => item.base === base);
  if (!release || base !== release.base) return problems;
  try {
    for (const [path, expected] of Object.entries(release.files)) {
      const actual = createHash('sha256').update(readFileSync(join(cwd, path))).digest('hex');
      if (actual !== expected) return problems;
    }
  } catch {
    return problems;
  }
  const approved = new Set(release.allowed);
  return problems.filter(problem => !approved.has(problem));
}

// Catch common accidental additions to the public content sources. Existing
// public content remains open to corrections under its existing licence.
export function findPublicContentAdditions(base, cwd = process.cwd()) {
  if (!/^[a-f0-9]{40}$/i.test(base)) throw new Error('A full pull request base commit SHA is required.');
  // On the first PR introducing this policy, the target can predate the
  // content library itself. Review that migration manually; later PRs compare
  // against a base that already contains the guard and the existing library.
  try { git(cwd, ['cat-file', '-e', `${base}:scripts/check-public-content.mjs`]); }
  catch { return null; }
  const added = git(cwd, ['diff', '--no-renames', '--name-only', '--diff-filter=A', '-z', base, '--', 'src/content/lessons', 'study-guides/books', 'public/study-guides']).split('\0').filter(Boolean);
  const problems = added.map(path => `new public content file: ${path}`);
  const compareRecords = (file, key) => {
    const before = JSON.parse(git(cwd, ['show', `${base}:${file}`]));
    const after = JSON.parse(readFileSync(`${cwd}/${file}`, 'utf8'));
    const oldIds = new Set(before[key].map(item => item.id));
    for (const record of after[key]) if (!oldIds.has(record.id)) problems.push(`new public ${key} record: ${record.id}`);
  };
  compareRecords('content-library/lesson-drafts.json', 'lessons');
  compareRecords('content-library/questions.json', 'questions');
  const slugs = source => new Set([...source.matchAll(/\bslug\s*:\s*["']([a-z0-9]+(?:-[a-z0-9]+)*)["']/g)].map(match => match[1]));
  const learningPath = 'src/data/learning.ts';
  const oldSlugs = slugs(git(cwd, ['show', `${base}:${learningPath}`]));
  const newSlugs = slugs(readFileSync(`${cwd}/${learningPath}`, 'utf8'));
  for (const slug of newSlugs) if (!oldSlugs.has(slug)) problems.push(`new public course or project: ${slug}`);
  const packs = file => {
    const totals = new Map();
    for (const pack of file.questionPacks) totals.set(pack.courseId, (totals.get(pack.courseId) ?? 0) + pack.questions.length);
    return totals;
  };
  const path = 'content-library/question-expansions.json';
  const oldPacks = packs(JSON.parse(git(cwd, ['show', `${base}:${path}`])));
  const newPacks = packs(JSON.parse(readFileSync(`${cwd}/${path}`, 'utf8')));
  for (const [subject, count] of newPacks) if (count > (oldPacks.get(subject) ?? 0)) problems.push(`new public practice questions for ${subject}`);
  return filterApprovedPublicAdditions(problems, base, cwd);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const problems = findPublicContentAdditions(process.env.PUBLIC_CONTENT_BASE_SHA ?? '');
    if (problems === null) {
      console.log('The target branch predates this policy. Review the initial public-content migration manually.');
    } else if (problems.length) {
      console.error('New learning material belongs in the private content release. Existing open content can still be corrected.');
      for (const problem of problems) console.error(`- ${problem}`);
      process.exitCode = 1;
    } else console.log('No unapproved public lesson, question, or guide sources detected.');
  } catch (error) {
    console.error(`Public content check failed: ${error.message}`);
    process.exitCode = 1;
  }
}
