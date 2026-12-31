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

// One-time approval for the expanded Python course, its two new core lessons,
// and the lambda/recursion practice set. Pin the full release and source files.
const approvedPythonCourseCompletion = {
  base: '02da4de98f93ad4501e91e7a077f3390badff82f',
  files: {
    'content-library/lesson-drafts.json': 'a54deab4cd15c8e6e7ae1556927f1a68627a056c4fc44ca3ca95a18de5b83b3a',
    'content-library/question-expansions.json': 'ba80a258d81ceac0899ea7421832fda1a3b4429ff45a7f325b7da01b44ca0824',
    'src/components/LessonExperience.astro': '81c833071f7c075742e1e6d2b447f047ef041a3293fcded7cd36d2a0e3a741ee',
    'src/content/lessons/python-lambda-functions.ts': 'a705de96acc5d9468093c34c03c4e0f2dd86c473c09c42d278e2b907b172380e',
    'src/content/lessons/python-recursion.ts': '270d7e9d8755d0f7396e826e2ca3940a7f7477b42aaede6e408a8d345edf9cb3',
    'src/data/learning.ts': 'cb49cf4dfd2badbdb3e86e1d94f61edc8a51b48db79c973ee91aa2d7f8824a23',
    'src/data/python-glossary.ts': '57e3340c95405ca678b3761569d6b44f41f42a1c759baf9f49a794f731edc85d',
  },
  allowed: [
    'new public content file: src/content/lessons/python-lambda-functions.ts',
    'new public content file: src/content/lessons/python-recursion.ts',
    'new public practice questions for python',
  ],
};

// The Java course expansion in PR #73 adds seven guided lessons. The release
// is limited to this base and these exact course sources.
const approvedJavaCourseCompletion = {
  base: 'e0f13979bab2acb2bb644a6081d67dc276e48fb6',
  files: {
    'content-library/lesson-drafts.json': 'a9d29e0ef0a10d3f53b167f2166b6accdee25e01f4a7b0177a7d292cb80f4ada',
    'src/data/learning.ts': '4e7d9fc814ba1176f563e19eecc8ed4f64bb2f64064572fbeec38503290057e4',
    'src/content/visuals/java.ts': '4db17a4064002c68ededec4eff37d29430f0a9ec014f3600276b6e4c9d3e4d89',
    'src/content/lessons/java-array-algorithms.ts': '0afa10af34e7e80df1ed6b0032cd869158c056ea4914af110f6a2f3f3b8477a9',
    'src/content/lessons/java-conditions-and-operators.ts': '7d309c88e172559c7fcfc645d723c48f02c4199fce3d04e6aa9192ea85ffb515',
    'src/content/lessons/java-console-input.ts': '01257278b5e50527d19d1081cbd198cc4945bc96cf7e4a8ca8e0c39f8f9135fd',
    'src/content/lessons/java-file-backed-loans.ts': '78699bd4a28c4bf242d5b1865527fbb9a372c4222981e2766d9c386e054d362d',
    'src/content/lessons/java-functional-interfaces.ts': 'da1e1f4a84e6782d417da97c14bc9b820c48248e1eed73d018bfc78396b212fa',
    'src/content/lessons/java-methods-and-recursion.ts': '333acd03335f7e07a4b37f5fd4691e69af882502653038b6bc0c1b13a6f2d4c7',
    'src/content/lessons/java-stacks-and-queues.ts': 'ac1fef4be80282ac32c2ed6a8ded368ccc7a4e1690bc87f9278d9a7c69ae5e08',
  },
  allowed: [
    'java-array-algorithms', 'java-conditions-and-operators', 'java-console-input',
    'java-file-backed-loans', 'java-functional-interfaces', 'java-methods-and-recursion',
    'java-stacks-and-queues',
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

// One-time approval for this reviewed guided-course and practice expansion.
// The base and exact reviewed files are pinned; unrelated additions remain guarded.
const approvedCoursesExpansion = {
  base: 'e2a1887c1b1cbb51c76c33d6307f1e958a4476eb',
  files: {
    'content-library/question-expansions.json': 'c89dc0e8639d2bab7515c841beedcde63693ea9ca3e17baa49fa3bd0085b575d',
    'public/examples/java/LibraryTracker.java': '7c4b2428ba25c7500ad9664dd4e14d8fd947fbe32eb86095fe7a67040fcc554a',
    'public/examples/web/index.html': '8d5113e8aa9398cfcf1b7696aecfa8e792d1c06bf79893df04f91a6eb2ee434b',
    'src/components/LessonExperience.astro': '278fd9bda31700de055a233bbfc2b76a2a0620932c1a675aec44ae7a779167f0',
    'src/components/ProjectCompletion.astro': 'd91b7ed9a857611b01d4d3a4cb4148f7fd5dd6b87210f5c61e3916c64386ec76',
    'src/content/lessons/accessible-forms.ts': '645fc2d9a80aa35d00df3d375ff28789ed4ed1e7372e513544c98033ab6dc424',
    'src/content/lessons/ai-adapting-language-models.ts': '49653438626d59085007bfcf46d0bd93ca3a2f3844e07e3728c0816a8041ea28',
    'src/content/lessons/ai-agents-and-workflows.ts': '3ba00c518a6501dafb9f6f9a2e2b4ed70d78a6c269f021b48a9c6adca49b35a4',
    'src/content/lessons/ai-cross-validation.ts': '95633e487db05cba861fe2a7108b1a0bdf06b6d9ed02b0694b7e358f77a7d03e',
    'src/content/lessons/ai-data-preparation.ts': '76d2de3b95e4cf0a046f49b9771dab0ae02e1396be669306a61e6c65a6ecb9b4',
    'src/content/lessons/ai-deployment-and-cost.ts': '15d072c80782a7b25c204bd1e2840d652951160be08407662a91c5673c1939d2',
    'src/content/lessons/ai-embeddings-and-similarity.ts': '99141a80d1717d282c319570fbb8b095edd393df40fd22cd285fad1a6cfc8e2a',
    'src/content/lessons/ai-generation-settings.ts': 'daf789e242f41ad23e16ef6797547fc5aca48903b92a7ffc9f0f17d25dc2d0f0',
    'src/content/lessons/ai-loss-and-optimization.ts': '1b80f03cc8720579e8e49112ca8ee460506423de567463b4a5181b3171d3b7c2',
    'src/content/lessons/ai-models-and-algorithms.ts': '68735eba4526fc63a151aee6482ff836382d46555eb9ddf534d6ee64b517eb9d',
    'src/content/lessons/ai-regression-evaluation.ts': '9ef0e00dbb66a1f90fe540f24328c60c70e6529272769c836879096c6127cbc3',
    'src/content/lessons/ai-retrieval-pipeline.ts': '9267d497e9a61769e9302db54e6d1010c7d1ae40ea3933925f0959bb35c2ce73',
    'src/content/lessons/ai-transformers-and-attention.ts': 'f27bfc0804c5e6c5356571f93594c9ddd9ea94f9b77e2fccb82aa014743b85f7',
    'src/content/lessons/web-css-basics.ts': '04ef3d5d3b77ad8321c2578ae7076f6317a6b8745a2e54c92b5d8673e8e4b620',
    'src/content/lessons/web-dom-and-state.ts': '5856b8d09eecaa6a08ce44509b9fce55e2b57e07fb223efa7bd47bd579b56ba0',
    'src/content/lessons/web-fetch-and-http.ts': '64c74af0fae2b2a19ca528c1350caac57731905b78836b80fd4f75d67837e6bc',
    'src/content/lessons/web-html-document.ts': '8c843f53a71df07bdc4cf8cfba7e1e5708a69def9d0fff97bfa817a877d1e17f',
    'src/content/lessons/web-javascript-fundamentals.ts': 'e9fae131f9110ad96a5c06ce4d58f7f1fe91496272d36aa3209ead84fbb3574b',
    'src/content/lessons/web-links-and-images.ts': '5c58a65a5c857b05283a16f8fbc4731f6a6ae43706d0a3f1685d1a06c90ee11a',
    'src/content/lessons/web-responsive-flexbox.ts': '9b59a2b7910f935881ffe9ca4b64bd3ee7db5120bcf7949dbef80b0734ac5746',
    'src/content/lessons/web-testing-and-publishing.ts': '8fd57352c8715b7ddf851fe30945f371909790ba64dbaf8edbfb66c390cd34bd',
    'src/data/java-lesson-checks.ts': 'bf988ec049709e944daf160aa1f273ba98e4f1b86703ac6fdd83a35fb94bce39',
    'src/data/learning.ts': 'dd877c45fecc8ff04eb8f68e233b0f88ade6ba8feaebea93c4978d65a196bd1b',
  },
  allowed: [
    'new public content file: src/content/lessons/ai-adapting-language-models.ts',
    'new public content file: src/content/lessons/ai-agents-and-workflows.ts',
    'new public content file: src/content/lessons/ai-cross-validation.ts',
    'new public content file: src/content/lessons/ai-data-preparation.ts',
    'new public content file: src/content/lessons/ai-deployment-and-cost.ts',
    'new public content file: src/content/lessons/ai-embeddings-and-similarity.ts',
    'new public content file: src/content/lessons/ai-generation-settings.ts',
    'new public content file: src/content/lessons/ai-loss-and-optimization.ts',
    'new public content file: src/content/lessons/ai-models-and-algorithms.ts',
    'new public content file: src/content/lessons/ai-regression-evaluation.ts',
    'new public content file: src/content/lessons/ai-retrieval-pipeline.ts',
    'new public content file: src/content/lessons/ai-transformers-and-attention.ts',
    'new public content file: src/content/lessons/web-css-basics.ts',
    'new public content file: src/content/lessons/web-dom-and-state.ts',
    'new public content file: src/content/lessons/web-fetch-and-http.ts',
    'new public content file: src/content/lessons/web-html-document.ts',
    'new public content file: src/content/lessons/web-javascript-fundamentals.ts',
    'new public content file: src/content/lessons/web-links-and-images.ts',
    'new public content file: src/content/lessons/web-responsive-flexbox.ts',
    'new public content file: src/content/lessons/web-testing-and-publishing.ts',
    'new public practice questions for generative-ai',
    'new public practice questions for git-linux',
    'new public practice questions for java',
    'new public practice questions for javascript-typescript',
    'new public practice questions for machine-learning',
    'new public practice questions for python',
    'new public practice questions for web-development',
  ],
};

// One-time approval for the reviewed C++ course, topics, and practice.
// Pin the base and exact source files; unrelated public additions remain guarded.
const approvedCppRelease = {
  base: 'c9eddd82cf723a58b616f8ff4cf2c0c305ad77fe',
  files: {
    'content-library/lesson-drafts.json': 'a1a224ac119852350eb1256ebb054ee4acf3c1cb9d2cf5b9146c7523d67d94b1',
    'content-library/question-expansions.json': '232fd0c40c31e932d033b9f4622e26203efae14e5b03b68cb505786503d19e2d',
    'public/examples/cpp/text-index.cpp': 'b2a307449dc7f7490ee6f2a9f099a1863401f817bbed9bbdccc4115f8cfa3302',
    'src/components/LessonExperience.astro': '3a002bfb46a657e1d6ce46ec9b2b8887ecad9856ecb0c57595a9b67550faf8cc',
    'src/content/lessons/cpp-course-algorithms.ts': '90fa40c336aef434fb0e68d6e0ee49fa3d959bd6969b959a3a4f46ae056c1722',
    'src/content/lessons/cpp-course-build-test.ts': '0a1bc6f3746aeb941d1744aed954f0ddbb2b94185946152cce41bb2ccc37c7a3',
    'src/content/lessons/cpp-course-classes.ts': '38383d372f19636ee4c20965ed8e0e79241c001e806c84ab21b33b68352622dc',
    'src/content/lessons/cpp-course-control-flow.ts': '7428175ff70e4f062e01efd51b32264c216dba0b20e38c305f3649f3d8700156',
    'src/content/lessons/cpp-course-copy-move.ts': 'af32bb200741c9dc1384d835d4dfa15d6d5f65bb8b7e1612c5c3f1da6d3e8a8c',
    'src/content/lessons/cpp-course-errors-files.ts': 'fbe006758611edfce76faf59a3c25a10f6cfa119b226231f3af41e638958b6e1',
    'src/content/lessons/cpp-course-first-program.ts': 'd42d56dd3a081c3807143f3241dd620f1485e4480c5e63408e9914bb425ba916',
    'src/content/lessons/cpp-course-functions.ts': '27f1e80a00b5eefca97a844a6c3f99d19a92175944b83894b95c36e7b66d5a9c',
    'src/content/lessons/cpp-course-iteration.ts': 'ab2b234cb13f2b01821707f95e5f44df47cd0b914e0f47b24bc1a3cb0187dac2',
    'src/content/lessons/cpp-course-maps.ts': '3b80440e3a6329ebe2790fe65cd189969e0d4e497d9470bf5fdee931b44a4a40',
    'src/content/lessons/cpp-course-ownership.ts': '3dbfb9e9fde0e65d47af82d6dd246fef93e430ff2037bb16b2ecd25c6e8ae944',
    'src/content/lessons/cpp-course-project.ts': '156712c688911130425463bee1a81989f671fb130de49aae29352b652a99e04c',
    'src/content/lessons/cpp-course-smart-pointers.ts': '928f2b5738195cb144d42deb89df336a1c3dc8c0a1975c4bb06826c942d89102',
    'src/content/lessons/cpp-course-strings.ts': 'b2bc5212a3a23fe00f25f319f0a654ced89862b5912462551a1de6d233034dbc',
    'src/content/lessons/cpp-course-templates.ts': 'f5b87ccd702177d84c726952dd722e7834b25a659ea48dedd29cdf00f59c2195',
    'src/content/lessons/cpp-course-threads.ts': 'bf2efe0dd541864926fff1c9cdd7c236fc2c1252c5bb9e0bee69fb63775a4fad',
    'src/content/lessons/cpp-course-values.ts': '9f09cbc375dd2ee051ed4ec4e67cc14db2e879cb0b2cd0385d314efc61cea891',
    'src/content/lessons/cpp-course-vectors.ts': '5bc8017596b86b3a646189fc77d9a6cee157beea003cd82e627505b588bf599f',
    'src/data/learning.ts': '5b4759541f979f295601b24d5f35f48e9e0048b7e88602176546fd901c4d1647',
  },
  allowed: [
    'new public content file: src/content/lessons/cpp-course-algorithms.ts',
    'new public content file: src/content/lessons/cpp-course-build-test.ts',
    'new public content file: src/content/lessons/cpp-course-classes.ts',
    'new public content file: src/content/lessons/cpp-course-control-flow.ts',
    'new public content file: src/content/lessons/cpp-course-copy-move.ts',
    'new public content file: src/content/lessons/cpp-course-errors-files.ts',
    'new public content file: src/content/lessons/cpp-course-first-program.ts',
    'new public content file: src/content/lessons/cpp-course-functions.ts',
    'new public content file: src/content/lessons/cpp-course-iteration.ts',
    'new public content file: src/content/lessons/cpp-course-maps.ts',
    'new public content file: src/content/lessons/cpp-course-ownership.ts',
    'new public content file: src/content/lessons/cpp-course-project.ts',
    'new public content file: src/content/lessons/cpp-course-smart-pointers.ts',
    'new public content file: src/content/lessons/cpp-course-strings.ts',
    'new public content file: src/content/lessons/cpp-course-templates.ts',
    'new public content file: src/content/lessons/cpp-course-threads.ts',
    'new public content file: src/content/lessons/cpp-course-values.ts',
    'new public content file: src/content/lessons/cpp-course-vectors.ts',
    'new public lessons record: cpp-compilation-and-a-first-program',
    'new public lessons record: cpp-types-and-initialization',
    'new public lessons record: cpp-control-flow-and-functions',
    'new public lessons record: cpp-strings-and-vectors',
    'new public lessons record: cpp-iterators-and-range-loops',
    'new public lessons record: cpp-algorithms-and-lambdas',
    'new public lessons record: cpp-associative-containers',
    'new public lessons record: cpp-smart-pointers',
    'new public lessons record: cpp-classes-and-invariants',
    'new public lessons record: cpp-copy-and-move-semantics',
    'new public lessons record: cpp-errors-and-exceptions',
    'new public lessons record: cpp-templates-and-generic-code',
    'new public lessons record: cpp-build-tools-and-sanitizers',
    'new public lessons record: cpp-mini-project-text-index',
    'new public lessons record: cpp-header-and-source-organization',
    'new public lessons record: cpp-concurrency-and-data-races',
    'new public lessons record: cpp-api-ownership-review',
    'new public course or project: cpp-programming-foundations',
    'new public course or project: cpp-text-index',
    'new public practice questions for cpp',
  ],
};

// One-time approval for the reviewed AWS course, topics, and practice.
// Pin the base and exact source files; unrelated public additions remain guarded.
const approvedAwsRelease = {
  base: '1008039d78a7eda6dd80bf784a87924a7f7d6526',
  files: {
    'content-library/lesson-drafts.json': '07e653450625676ef8e41db3c931ec625a03dfd34c5fe4d8b576c3d49cdc98a7',
    'content-library/question-expansions.json': '69f6eca542c5af57a6853bb5dbe0b894454993eaf1afe6983cbc165fecd0ea5f',
    'public/examples/aws/estimate-cost.py': 'efce1ea43fc3de9bab0a31709aaf231ed4e2004fcff6dfaae4424f969c8391f0',
    'src/components/LessonExperience.astro': '86ad7a0cc1ce7c536903425b68feab763e8c8363a2ad3aeb21ba62b5da99256e',
    'src/content/lessons/aws-course-cloud-basics.ts': '9000885f4c862e9990b7b2b22e133064ebb72e4b677321173d70477027a649bd',
    'src/content/lessons/aws-course-compute.ts': '8471868e3d7ff9d4312181a1946a9e451de0d312648df530271d25b2b59e0e59',
    'src/content/lessons/aws-course-containers.ts': 'dc2f8c2ef83b847ebfa7465d8ee1f47bec7552131c40b2d6d9a44e51c44591a4',
    'src/content/lessons/aws-course-costs.ts': '937b7e4c2dabd35cb5e2c7f553cb59ac182c4a4376a0be7d5355cc197b4c997c',
    'src/content/lessons/aws-course-databases.ts': '38f2b79d3837f6a0f41b0585d1dbb9a4accb8b390a07fd9d5264352628614311',
    'src/content/lessons/aws-course-dns-cdn.ts': '5edccb3388878207439ea3c20da5098e7ada101e68fc6d0b1c4fa5318321eae2',
    'src/content/lessons/aws-course-events.ts': '98651feaeff08966f31502a00f13169ddc2e457f3a39caca01f50eb29df72a92',
    'src/content/lessons/aws-course-iac.ts': '111087aaafd4942f232200214f973dcc8e2ee744979edd8943bbd247159e85f1',
    'src/content/lessons/aws-course-iam.ts': '2a1be288928abdcecbfcf3ab3e1fe8a8faea9c71bf9ac1c31f814e78b1db8857',
    'src/content/lessons/aws-course-incidents.ts': '811980ff7ae51e32e29abc8583c123d1aefa6e58261057f0c60583cefa66aaab',
    'src/content/lessons/aws-course-monitoring.ts': '3c00cf1e3cc388c4a8e57ce73184c2cd0c066f2a8901d75289e47474584743f7',
    'src/content/lessons/aws-course-networking.ts': '90b407a8a5aaa831c608950e9b5afcbb441a2f84e82a355ff984179392953281',
    'src/content/lessons/aws-course-project.ts': '71b59511f94430a09e4a7caa55d580b9aba80d7a3026719a5edaa824ad014470',
    'src/content/lessons/aws-course-recovery.ts': '8717ee49ae30aa224e532b7bacedf11eae2b1602be5a0569dca9eeefbec6b6e1',
    'src/content/lessons/aws-course-regions-zones.ts': '2585e6e442d2b3a4ff92601c585fea7b3e8791daaf567d3b62f0473c82a0cbf0',
    'src/content/lessons/aws-course-scaling.ts': '2695652462209519db695c5a7fe59c13950b830c75d54cd434e935ed73737e8e',
    'src/content/lessons/aws-course-secrets.ts': '9bfe1f54cce2f6978c0e5c5c9703b6dfcf59d36541fa37a759e4c9ed4da2e4ed',
    'src/content/lessons/aws-course-shared-responsibility.ts': 'fe9b946674083f3f25eb5596c7cd11d5057a867029289c50dbd263f16c118dfa',
    'src/content/lessons/aws-course-static-site.ts': '160f539a59eea9361bcc607777e62346b202ce54633c5a71024bf6e98dbf2ce7',
    'src/content/lessons/aws-course-storage.ts': 'd1e335aa35aa9487c4c03f3b79dd90959dac7efe579a069e1d78319ef4984327',
    'src/content/lessons/aws-course-well-architected.ts': '571aff29ee91d77da55b1a57ce23e23a5f75055e390cd4736f0e62dd24a00ea0',
    'src/data/learning.ts': '67a2df1f4c9829e2e6e2d57fcab11b7d5af9edb6a8c76e1bb8c364b74c8388b9',
  },
  allowed: [
    'new public content file: src/content/lessons/aws-course-cloud-basics.ts',
    'new public content file: src/content/lessons/aws-course-compute.ts',
    'new public content file: src/content/lessons/aws-course-containers.ts',
    'new public content file: src/content/lessons/aws-course-costs.ts',
    'new public content file: src/content/lessons/aws-course-databases.ts',
    'new public content file: src/content/lessons/aws-course-dns-cdn.ts',
    'new public content file: src/content/lessons/aws-course-events.ts',
    'new public content file: src/content/lessons/aws-course-iac.ts',
    'new public content file: src/content/lessons/aws-course-iam.ts',
    'new public content file: src/content/lessons/aws-course-incidents.ts',
    'new public content file: src/content/lessons/aws-course-monitoring.ts',
    'new public content file: src/content/lessons/aws-course-networking.ts',
    'new public content file: src/content/lessons/aws-course-project.ts',
    'new public content file: src/content/lessons/aws-course-recovery.ts',
    'new public content file: src/content/lessons/aws-course-regions-zones.ts',
    'new public content file: src/content/lessons/aws-course-scaling.ts',
    'new public content file: src/content/lessons/aws-course-secrets.ts',
    'new public content file: src/content/lessons/aws-course-shared-responsibility.ts',
    'new public content file: src/content/lessons/aws-course-static-site.ts',
    'new public content file: src/content/lessons/aws-course-storage.ts',
    'new public content file: src/content/lessons/aws-course-well-architected.ts',
    'new public lessons record: aws-compute-choices',
    'new public lessons record: aws-object-and-block-storage',
    'new public lessons record: aws-relational-and-key-value-databases',
    'new public lessons record: aws-vpc-networking',
    'new public lessons record: aws-load-balancing-and-scaling',
    'new public lessons record: aws-monitoring-and-audit-logs',
    'new public lessons record: aws-infrastructure-as-code',
    'new public lessons record: aws-backups-and-recovery',
    'new public lessons record: aws-well-architected-tradeoffs',
    'new public lessons record: aws-serverless-event-flows',
    'new public lessons record: aws-static-website-architecture',
    'new public lessons record: aws-mini-project-architecture-review',
    'new public lessons record: aws-content-delivery-and-dns',
    'new public lessons record: aws-containers-and-deployment-choices',
    'new public lessons record: aws-secrets-and-encryption-controls',
    'new public lessons record: aws-cloud-incident-tabletop',
    'new public course or project: aws-cloud-foundations',
    'new public course or project: aws-architecture-review',
    'new public practice questions for aws',
  ],
};

// One-time approval for the stacked AWS and system design releases.
// Accept the original main commit or the exact AWS release tree after it merges.
// Both the approved source files and the allowed additions remain pinned.
const approvedSystemDesignRelease = {
  base: '1008039d78a7eda6dd80bf784a87924a7f7d6526',
  baseTree: '4c1964f18f5204fc3b2371704d971c1ce8a81a82',
  files: {
    'content-library/lesson-drafts.json': '8090bd829bfa6b9f1f1681c909dd8fb2fd86b06b628ffec370463b2bd6837a55',
    'content-library/question-expansions.json': '7d3d5740958828e1e90da41ca26fca535d2229d005bfceab3fe2431f6ac77414',
    'public/examples/aws/estimate-cost.py': 'efce1ea43fc3de9bab0a31709aaf231ed4e2004fcff6dfaae4424f969c8391f0',
    'public/examples/system-design/capacity-plan.py': '031e5a3c8c94a43913a5314eaa4e4019d9b28ade9f843d45ab3d606a5776bcce',
    'src/components/LessonExperience.astro': '79e340c665a38d8a1f7adb1f84dd4ac94c163b01380c064c3026e2b78c78f427',
    'src/content/lessons/aws-course-cloud-basics.ts': '9000885f4c862e9990b7b2b22e133064ebb72e4b677321173d70477027a649bd',
    'src/content/lessons/aws-course-compute.ts': '8471868e3d7ff9d4312181a1946a9e451de0d312648df530271d25b2b59e0e59',
    'src/content/lessons/aws-course-containers.ts': 'dc2f8c2ef83b847ebfa7465d8ee1f47bec7552131c40b2d6d9a44e51c44591a4',
    'src/content/lessons/aws-course-costs.ts': '937b7e4c2dabd35cb5e2c7f553cb59ac182c4a4376a0be7d5355cc197b4c997c',
    'src/content/lessons/aws-course-databases.ts': '38f2b79d3837f6a0f41b0585d1dbb9a4accb8b390a07fd9d5264352628614311',
    'src/content/lessons/aws-course-dns-cdn.ts': '5edccb3388878207439ea3c20da5098e7ada101e68fc6d0b1c4fa5318321eae2',
    'src/content/lessons/aws-course-events.ts': '98651feaeff08966f31502a00f13169ddc2e457f3a39caca01f50eb29df72a92',
    'src/content/lessons/aws-course-iac.ts': '111087aaafd4942f232200214f973dcc8e2ee744979edd8943bbd247159e85f1',
    'src/content/lessons/aws-course-iam.ts': '2a1be288928abdcecbfcf3ab3e1fe8a8faea9c71bf9ac1c31f814e78b1db8857',
    'src/content/lessons/aws-course-incidents.ts': '811980ff7ae51e32e29abc8583c123d1aefa6e58261057f0c60583cefa66aaab',
    'src/content/lessons/aws-course-monitoring.ts': '3c00cf1e3cc388c4a8e57ce73184c2cd0c066f2a8901d75289e47474584743f7',
    'src/content/lessons/aws-course-networking.ts': '90b407a8a5aaa831c608950e9b5afcbb441a2f84e82a355ff984179392953281',
    'src/content/lessons/aws-course-project.ts': '71b59511f94430a09e4a7caa55d580b9aba80d7a3026719a5edaa824ad014470',
    'src/content/lessons/aws-course-recovery.ts': '8717ee49ae30aa224e532b7bacedf11eae2b1602be5a0569dca9eeefbec6b6e1',
    'src/content/lessons/aws-course-regions-zones.ts': '2585e6e442d2b3a4ff92601c585fea7b3e8791daaf567d3b62f0473c82a0cbf0',
    'src/content/lessons/aws-course-scaling.ts': '2695652462209519db695c5a7fe59c13950b830c75d54cd434e935ed73737e8e',
    'src/content/lessons/aws-course-secrets.ts': '9bfe1f54cce2f6978c0e5c5c9703b6dfcf59d36541fa37a759e4c9ed4da2e4ed',
    'src/content/lessons/aws-course-shared-responsibility.ts': 'fe9b946674083f3f25eb5596c7cd11d5057a867029289c50dbd263f16c118dfa',
    'src/content/lessons/aws-course-static-site.ts': '160f539a59eea9361bcc607777e62346b202ce54633c5a71024bf6e98dbf2ce7',
    'src/content/lessons/aws-course-storage.ts': 'd1e335aa35aa9487c4c03f3b79dd90959dac7efe579a069e1d78319ef4984327',
    'src/content/lessons/aws-course-well-architected.ts': '571aff29ee91d77da55b1a57ce23e23a5f75055e390cd4736f0e62dd24a00ea0',
    'src/content/lessons/system-course-api.ts': 'e5102407d8175dc6f1dac7ad191d16c8b95a7c5d58245bbfb0ee520cf530e849',
    'src/content/lessons/system-course-availability.ts': 'a218d0d21054cf5396500d0f8cba40335b4094b81ca04345344378237f1cdc93',
    'src/content/lessons/system-course-cache.ts': '463a5ca72f2a6dca528149c3142c2e285615d31af1be8f225f35145656446e10',
    'src/content/lessons/system-course-capacity.ts': 'a34bdacbdbafd664d43b2263aa166e7c4513610c0abf36b4c794c5de775c7327',
    'src/content/lessons/system-course-consistency.ts': '22746935e096e41ca0bfa2a1f8d2a7e2347d07054d5b93d8bf5970e711066038',
    'src/content/lessons/system-course-data.ts': '16c8cd8080df3a090ea8e2435bcc1b152838e5c07518ee4f7533daf134b38e7c',
    'src/content/lessons/system-course-evolution.ts': '3ace4b7b8a52553ec239d79b00fafbcb22b75d1af41c4557c771f72ec498f8ea',
    'src/content/lessons/system-course-feed.ts': 'e3862ddbed7c8226965b642598c299ed7165225c6ab2dbb980a0b6ce7f187f0a',
    'src/content/lessons/system-course-files.ts': 'c7973d2c9ad1bc489093dccb42a7d03fd21a709a1bbb4c9470dac05a79150837',
    'src/content/lessons/system-course-load-balancing.ts': 'e79b60b49a3fb0e33cc5953dd0fbdfd113582101879f419ad2c1c2ed51e1dbcc',
    'src/content/lessons/system-course-observability.ts': '32c1ddf673df52c05bb274a2c219641833ee9c37d529dcddc5f5400e55234eb6',
    'src/content/lessons/system-course-partition.ts': '1d7308fcc84ba5196b3c3a1711d17b690fd40b3aeac1f67ea9ea265791be1b20',
    'src/content/lessons/system-course-queues.ts': '1e924e4e1c122e4b9bbde715a6bceb7a077eace9d8bd47d9a888c7fb5017dfbb',
    'src/content/lessons/system-course-rate-limit.ts': '8d88c623a3efe8e09d1bf4c928f86adc246c7373d355b2ce0322e39591a3dd1b',
    'src/content/lessons/system-course-recovery.ts': '8f958b3a00f62a5ca8ce3d2d863fa5152c88dd1242cf3dfcd214473a0b0b01fd',
    'src/content/lessons/system-course-replication.ts': '04c20e5ba9123bf910d29e65a01962f9450093efe5c3b094143f902022729ffa',
    'src/content/lessons/system-course-request-path.ts': '50ff782b9cfa974671781c16c96136136306b1e62fff7ef79ce21da401a7b0cf',
    'src/content/lessons/system-course-requirements.ts': 'c301ba6eca69ef0602c864fcfec0fc145b1ddb52723c5dac36413bf467a46b5c',
    'src/content/lessons/system-course-retries.ts': '278c816122dd5caf12f732bc0e628f35f1280f983e34a21b91af7d3a6bbe2962',
    'src/content/lessons/system-course-review.ts': 'd24ee7deb4e076b42feff6e9f1a37e94cc4182e27b9c9ec07bb9d14cd2af3ca2',
    'src/content/lessons/system-course-shortener.ts': '0229f4bb83ed5bd2bb52bdfe3188aed17d0a6ed3fd3cc3a454942f72f059309f',
    'src/content/lessons/system-course-traffic.ts': '7877b5c6b2777a42e4fb3a962e7b4c2f7608e40f94118c1e41d04287c66dacce',
    'src/data/learning.ts': '8f034d76eb04a0e72aeca99272477a3be55f50fd7700dbe817ac16bcf14e44e1',
  },
  allowed: [
    'new public content file: src/content/lessons/aws-course-cloud-basics.ts',
    'new public content file: src/content/lessons/aws-course-compute.ts',
    'new public content file: src/content/lessons/aws-course-containers.ts',
    'new public content file: src/content/lessons/aws-course-costs.ts',
    'new public content file: src/content/lessons/aws-course-databases.ts',
    'new public content file: src/content/lessons/aws-course-dns-cdn.ts',
    'new public content file: src/content/lessons/aws-course-events.ts',
    'new public content file: src/content/lessons/aws-course-iac.ts',
    'new public content file: src/content/lessons/aws-course-iam.ts',
    'new public content file: src/content/lessons/aws-course-incidents.ts',
    'new public content file: src/content/lessons/aws-course-monitoring.ts',
    'new public content file: src/content/lessons/aws-course-networking.ts',
    'new public content file: src/content/lessons/aws-course-project.ts',
    'new public content file: src/content/lessons/aws-course-recovery.ts',
    'new public content file: src/content/lessons/aws-course-regions-zones.ts',
    'new public content file: src/content/lessons/aws-course-scaling.ts',
    'new public content file: src/content/lessons/aws-course-secrets.ts',
    'new public content file: src/content/lessons/aws-course-shared-responsibility.ts',
    'new public content file: src/content/lessons/aws-course-static-site.ts',
    'new public content file: src/content/lessons/aws-course-storage.ts',
    'new public content file: src/content/lessons/aws-course-well-architected.ts',
    'new public content file: src/content/lessons/system-course-api.ts',
    'new public content file: src/content/lessons/system-course-availability.ts',
    'new public content file: src/content/lessons/system-course-cache.ts',
    'new public content file: src/content/lessons/system-course-capacity.ts',
    'new public content file: src/content/lessons/system-course-consistency.ts',
    'new public content file: src/content/lessons/system-course-data.ts',
    'new public content file: src/content/lessons/system-course-evolution.ts',
    'new public content file: src/content/lessons/system-course-feed.ts',
    'new public content file: src/content/lessons/system-course-files.ts',
    'new public content file: src/content/lessons/system-course-load-balancing.ts',
    'new public content file: src/content/lessons/system-course-observability.ts',
    'new public content file: src/content/lessons/system-course-partition.ts',
    'new public content file: src/content/lessons/system-course-queues.ts',
    'new public content file: src/content/lessons/system-course-rate-limit.ts',
    'new public content file: src/content/lessons/system-course-recovery.ts',
    'new public content file: src/content/lessons/system-course-replication.ts',
    'new public content file: src/content/lessons/system-course-request-path.ts',
    'new public content file: src/content/lessons/system-course-requirements.ts',
    'new public content file: src/content/lessons/system-course-retries.ts',
    'new public content file: src/content/lessons/system-course-review.ts',
    'new public content file: src/content/lessons/system-course-shortener.ts',
    'new public content file: src/content/lessons/system-course-traffic.ts',
    'new public lessons record: aws-compute-choices',
    'new public lessons record: aws-object-and-block-storage',
    'new public lessons record: aws-relational-and-key-value-databases',
    'new public lessons record: aws-vpc-networking',
    'new public lessons record: aws-load-balancing-and-scaling',
    'new public lessons record: aws-monitoring-and-audit-logs',
    'new public lessons record: aws-infrastructure-as-code',
    'new public lessons record: aws-backups-and-recovery',
    'new public lessons record: aws-well-architected-tradeoffs',
    'new public lessons record: aws-serverless-event-flows',
    'new public lessons record: aws-static-website-architecture',
    'new public lessons record: aws-mini-project-architecture-review',
    'new public lessons record: aws-content-delivery-and-dns',
    'new public lessons record: aws-containers-and-deployment-choices',
    'new public lessons record: aws-secrets-and-encryption-controls',
    'new public lessons record: aws-cloud-incident-tabletop',
    'new public lessons record: system-design-latency-throughput-and-capacity',
    'new public lessons record: system-design-request-paths-and-api-contracts',
    'new public lessons record: system-design-data-modeling-and-access-patterns',
    'new public lessons record: system-design-load-balancing-and-stateless-services',
    'new public lessons record: system-design-caching-and-invalidation',
    'new public lessons record: system-design-replication-and-consistency',
    'new public lessons record: system-design-partitioning-and-hot-keys',
    'new public lessons record: system-design-queues-and-asynchronous-work',
    'new public lessons record: system-design-availability-and-failure-domains',
    'new public lessons record: system-design-observability-and-objectives',
    'new public lessons record: system-design-design-a-url-shortener',
    'new public lessons record: system-design-design-a-news-feed',
    'new public lessons record: system-design-design-a-file-sharing-service',
    'new public lessons record: system-design-design-review-and-tradeoffs',
    'new public lessons record: system-design-consistency-models-and-user-expectations',
    'new public lessons record: system-design-rate-limiting-and-fairness',
    'new public lessons record: system-design-schema-evolution-and-compatibility',
    'new public lessons record: system-design-disaster-recovery-review',
    'new public course or project: aws-cloud-foundations',
    'new public course or project: aws-architecture-review',
    'new public course or project: system-design-foundations',
    'new public course or project: system-design-reading-list',
    'new public practice questions for aws',
    'new public practice questions for system-design',
  ],
};

// One-time approval for the stacked AWS, system design, and object design releases.
// Accept the original main commit or either exact preceding release tree.
// Every approved learning source and every allowed addition remains pinned.
const approvedOopRelease = {
  base: '1008039d78a7eda6dd80bf784a87924a7f7d6526',
  baseTrees: ['4c1964f18f5204fc3b2371704d971c1ce8a81a82', '9ec3ea6ba442378d564b168e4225ed8e257b7df3'],
  files: {
    'content-library/lesson-drafts.json': '7b35f1fa944e1d561fe839f32bb2a278e763254542e8dc3fbe8fe21b641d9355',
    'content-library/question-expansions.json': 'fc654ace56dde061ee5069facb156f6d4f93c3b838d6709f08d4b964b5f9417e',
    'public/examples/aws/estimate-cost.py': 'efce1ea43fc3de9bab0a31709aaf231ed4e2004fcff6dfaae4424f969c8391f0',
    'public/examples/oop/lending.py': '387082e78eab696111e81e3cfe353a1a1a66e6a1491f088035f8aa22ffed8c77',
    'public/examples/system-design/capacity-plan.py': '031e5a3c8c94a43913a5314eaa4e4019d9b28ade9f843d45ab3d606a5776bcce',
    'src/components/LessonExperience.astro': '5d4c2bed8aed32620642a5c88b9893f904b454fc0a38305f47087d0c2e939f69',
    'src/content/lessons/aws-course-cloud-basics.ts': '9000885f4c862e9990b7b2b22e133064ebb72e4b677321173d70477027a649bd',
    'src/content/lessons/aws-course-compute.ts': '8471868e3d7ff9d4312181a1946a9e451de0d312648df530271d25b2b59e0e59',
    'src/content/lessons/aws-course-containers.ts': 'dc2f8c2ef83b847ebfa7465d8ee1f47bec7552131c40b2d6d9a44e51c44591a4',
    'src/content/lessons/aws-course-costs.ts': '937b7e4c2dabd35cb5e2c7f553cb59ac182c4a4376a0be7d5355cc197b4c997c',
    'src/content/lessons/aws-course-databases.ts': '38f2b79d3837f6a0f41b0585d1dbb9a4accb8b390a07fd9d5264352628614311',
    'src/content/lessons/aws-course-dns-cdn.ts': '5edccb3388878207439ea3c20da5098e7ada101e68fc6d0b1c4fa5318321eae2',
    'src/content/lessons/aws-course-events.ts': '98651feaeff08966f31502a00f13169ddc2e457f3a39caca01f50eb29df72a92',
    'src/content/lessons/aws-course-iac.ts': '111087aaafd4942f232200214f973dcc8e2ee744979edd8943bbd247159e85f1',
    'src/content/lessons/aws-course-iam.ts': '2a1be288928abdcecbfcf3ab3e1fe8a8faea9c71bf9ac1c31f814e78b1db8857',
    'src/content/lessons/aws-course-incidents.ts': '811980ff7ae51e32e29abc8583c123d1aefa6e58261057f0c60583cefa66aaab',
    'src/content/lessons/aws-course-monitoring.ts': '3c00cf1e3cc388c4a8e57ce73184c2cd0c066f2a8901d75289e47474584743f7',
    'src/content/lessons/aws-course-networking.ts': '90b407a8a5aaa831c608950e9b5afcbb441a2f84e82a355ff984179392953281',
    'src/content/lessons/aws-course-project.ts': '71b59511f94430a09e4a7caa55d580b9aba80d7a3026719a5edaa824ad014470',
    'src/content/lessons/aws-course-recovery.ts': '8717ee49ae30aa224e532b7bacedf11eae2b1602be5a0569dca9eeefbec6b6e1',
    'src/content/lessons/aws-course-regions-zones.ts': '2585e6e442d2b3a4ff92601c585fea7b3e8791daaf567d3b62f0473c82a0cbf0',
    'src/content/lessons/aws-course-scaling.ts': '2695652462209519db695c5a7fe59c13950b830c75d54cd434e935ed73737e8e',
    'src/content/lessons/aws-course-secrets.ts': '9bfe1f54cce2f6978c0e5c5c9703b6dfcf59d36541fa37a759e4c9ed4da2e4ed',
    'src/content/lessons/aws-course-shared-responsibility.ts': 'fe9b946674083f3f25eb5596c7cd11d5057a867029289c50dbd263f16c118dfa',
    'src/content/lessons/aws-course-static-site.ts': '160f539a59eea9361bcc607777e62346b202ce54633c5a71024bf6e98dbf2ce7',
    'src/content/lessons/aws-course-storage.ts': 'd1e335aa35aa9487c4c03f3b79dd90959dac7efe579a069e1d78319ef4984327',
    'src/content/lessons/aws-course-well-architected.ts': '571aff29ee91d77da55b1a57ce23e23a5f75055e390cd4736f0e62dd24a00ea0',
    'src/content/lessons/oop-course-cohesion-and-coupling.ts': 'c51fe30e2fc4b1e3e55022da6e0afa204ae9f6c093122f3ebb8f274887b27391',
    'src/content/lessons/oop-course-composition-and-delegation.ts': '148e8fddb9e60cb1fc392a4f164883ded6486d5f9b01308e0812f45a64bf50eb',
    'src/content/lessons/oop-course-constructors-and-lifecycle.ts': '086fad509569f5ec676cb2596107afe92dcdd5b90c1c3fc1ac5d5e94e104bba3',
    'src/content/lessons/oop-course-dependency-inversion.ts': '801e3956094504a5a1f4618e9a950ec60b30b864e466eeb9b3e73ea46d50b8a7',
    'src/content/lessons/oop-course-domain-and-persistence-models.ts': 'e4df98e7cdd185aa5e845a09ad0b79729ba9ff913097d347b5064da65bc60f66',
    'src/content/lessons/oop-course-encapsulation-and-invariants.ts': '09b4e5466851d7a85033958795ea1d94de2b079297e53d88f4561556870005ba',
    'src/content/lessons/oop-course-events-and-observers.ts': '0dc5b56e1444304d6055f2dcf536b1d88da4d89415dc5dfbf9bb4619adc1b5b7',
    'src/content/lessons/oop-course-factories-and-construction.ts': '96a61a9bf10d8ee2038a4b95eab84ea1dcc79e0cf145ccad249b5d272f54ed3e',
    'src/content/lessons/oop-course-inheritance-and-substitution.ts': 'a7a972f6f44acf7fecf6662360e07dfcbc0bf5a4db19359e3bb9f31098a5a9fd',
    'src/content/lessons/oop-course-interfaces-and-contracts.ts': '6e215db3b9ccd11eba7b7ed286fccb8bafbddd1fffd5d5d8cb99fa5803e4e164',
    'src/content/lessons/oop-course-mini-project-lending-model.ts': '6c546758bebda4374d9e2fc87d22c9a82c3ee2eca2204c4a1c70e2ef4d3ea2a5',
    'src/content/lessons/oop-course-polymorphism.ts': 'fc7dd9251bc81a9c7e0a33965b9b1a95bf68222bda4710eb5ff81cd18395af6e',
    'src/content/lessons/oop-course-refactoring-safely.ts': '10cbd73f9e6e4aace12fbfca12766e35841364af5732d1b7cc7a0d4c465894e8',
    'src/content/lessons/oop-course-state-behavior-and-identity.ts': '060644db8f8e6b44753a1c02ec90697b9ebaf4e8cc15745d252f56d18ac0c577',
    'src/content/lessons/oop-course-state-machines-and-lifecycle-rules.ts': '3c16b7822d2c858959c5b08ccf2914312bcfd9502484f2f92f0ed57c33f4024a',
    'src/content/lessons/oop-course-strategy-and-policy-objects.ts': '366a9c23d18d30eba5ce6a84bffa94bd3c5bed26b7d89c0032101cdd297040c4',
    'src/content/lessons/oop-course-testing-object-behavior.ts': 'd69d0efc9ff19189e23e5b605a19dcc3d82f7e4ae62ef957445b752841498d31',
    'src/content/lessons/oop-course-value-objects-and-entities.ts': 'a214aaa7f33fea329cb6c166521515fade328807d7f2f9ce05d7b4f940177157',
    'src/content/lessons/system-course-api.ts': 'e5102407d8175dc6f1dac7ad191d16c8b95a7c5d58245bbfb0ee520cf530e849',
    'src/content/lessons/system-course-availability.ts': 'a218d0d21054cf5396500d0f8cba40335b4094b81ca04345344378237f1cdc93',
    'src/content/lessons/system-course-cache.ts': '463a5ca72f2a6dca528149c3142c2e285615d31af1be8f225f35145656446e10',
    'src/content/lessons/system-course-capacity.ts': 'a34bdacbdbafd664d43b2263aa166e7c4513610c0abf36b4c794c5de775c7327',
    'src/content/lessons/system-course-consistency.ts': '22746935e096e41ca0bfa2a1f8d2a7e2347d07054d5b93d8bf5970e711066038',
    'src/content/lessons/system-course-data.ts': '16c8cd8080df3a090ea8e2435bcc1b152838e5c07518ee4f7533daf134b38e7c',
    'src/content/lessons/system-course-evolution.ts': '3ace4b7b8a52553ec239d79b00fafbcb22b75d1af41c4557c771f72ec498f8ea',
    'src/content/lessons/system-course-feed.ts': 'e3862ddbed7c8226965b642598c299ed7165225c6ab2dbb980a0b6ce7f187f0a',
    'src/content/lessons/system-course-files.ts': 'c7973d2c9ad1bc489093dccb42a7d03fd21a709a1bbb4c9470dac05a79150837',
    'src/content/lessons/system-course-load-balancing.ts': 'e79b60b49a3fb0e33cc5953dd0fbdfd113582101879f419ad2c1c2ed51e1dbcc',
    'src/content/lessons/system-course-observability.ts': '32c1ddf673df52c05bb274a2c219641833ee9c37d529dcddc5f5400e55234eb6',
    'src/content/lessons/system-course-partition.ts': '1d7308fcc84ba5196b3c3a1711d17b690fd40b3aeac1f67ea9ea265791be1b20',
    'src/content/lessons/system-course-queues.ts': '1e924e4e1c122e4b9bbde715a6bceb7a077eace9d8bd47d9a888c7fb5017dfbb',
    'src/content/lessons/system-course-rate-limit.ts': '8d88c623a3efe8e09d1bf4c928f86adc246c7373d355b2ce0322e39591a3dd1b',
    'src/content/lessons/system-course-recovery.ts': '8f958b3a00f62a5ca8ce3d2d863fa5152c88dd1242cf3dfcd214473a0b0b01fd',
    'src/content/lessons/system-course-replication.ts': '04c20e5ba9123bf910d29e65a01962f9450093efe5c3b094143f902022729ffa',
    'src/content/lessons/system-course-request-path.ts': '50ff782b9cfa974671781c16c96136136306b1e62fff7ef79ce21da401a7b0cf',
    'src/content/lessons/system-course-requirements.ts': 'c301ba6eca69ef0602c864fcfec0fc145b1ddb52723c5dac36413bf467a46b5c',
    'src/content/lessons/system-course-retries.ts': '278c816122dd5caf12f732bc0e628f35f1280f983e34a21b91af7d3a6bbe2962',
    'src/content/lessons/system-course-review.ts': 'd24ee7deb4e076b42feff6e9f1a37e94cc4182e27b9c9ec07bb9d14cd2af3ca2',
    'src/content/lessons/system-course-shortener.ts': '0229f4bb83ed5bd2bb52bdfe3188aed17d0a6ed3fd3cc3a454942f72f059309f',
    'src/content/lessons/system-course-traffic.ts': '7877b5c6b2777a42e4fb3a962e7b4c2f7608e40f94118c1e41d04287c66dacce',
    'src/data/learning.ts': 'c81fbe7223da98537c0de7e374f599cba691cc9570305c9e5cc88bed417c6636',
  },
  allowed: [
    'new public content file: src/content/lessons/aws-course-cloud-basics.ts',
    'new public content file: src/content/lessons/aws-course-compute.ts',
    'new public content file: src/content/lessons/aws-course-containers.ts',
    'new public content file: src/content/lessons/aws-course-costs.ts',
    'new public content file: src/content/lessons/aws-course-databases.ts',
    'new public content file: src/content/lessons/aws-course-dns-cdn.ts',
    'new public content file: src/content/lessons/aws-course-events.ts',
    'new public content file: src/content/lessons/aws-course-iac.ts',
    'new public content file: src/content/lessons/aws-course-iam.ts',
    'new public content file: src/content/lessons/aws-course-incidents.ts',
    'new public content file: src/content/lessons/aws-course-monitoring.ts',
    'new public content file: src/content/lessons/aws-course-networking.ts',
    'new public content file: src/content/lessons/aws-course-project.ts',
    'new public content file: src/content/lessons/aws-course-recovery.ts',
    'new public content file: src/content/lessons/aws-course-regions-zones.ts',
    'new public content file: src/content/lessons/aws-course-scaling.ts',
    'new public content file: src/content/lessons/aws-course-secrets.ts',
    'new public content file: src/content/lessons/aws-course-shared-responsibility.ts',
    'new public content file: src/content/lessons/aws-course-static-site.ts',
    'new public content file: src/content/lessons/aws-course-storage.ts',
    'new public content file: src/content/lessons/aws-course-well-architected.ts',
    'new public content file: src/content/lessons/oop-course-cohesion-and-coupling.ts',
    'new public content file: src/content/lessons/oop-course-composition-and-delegation.ts',
    'new public content file: src/content/lessons/oop-course-constructors-and-lifecycle.ts',
    'new public content file: src/content/lessons/oop-course-dependency-inversion.ts',
    'new public content file: src/content/lessons/oop-course-domain-and-persistence-models.ts',
    'new public content file: src/content/lessons/oop-course-encapsulation-and-invariants.ts',
    'new public content file: src/content/lessons/oop-course-events-and-observers.ts',
    'new public content file: src/content/lessons/oop-course-factories-and-construction.ts',
    'new public content file: src/content/lessons/oop-course-inheritance-and-substitution.ts',
    'new public content file: src/content/lessons/oop-course-interfaces-and-contracts.ts',
    'new public content file: src/content/lessons/oop-course-mini-project-lending-model.ts',
    'new public content file: src/content/lessons/oop-course-polymorphism.ts',
    'new public content file: src/content/lessons/oop-course-refactoring-safely.ts',
    'new public content file: src/content/lessons/oop-course-state-behavior-and-identity.ts',
    'new public content file: src/content/lessons/oop-course-state-machines-and-lifecycle-rules.ts',
    'new public content file: src/content/lessons/oop-course-strategy-and-policy-objects.ts',
    'new public content file: src/content/lessons/oop-course-testing-object-behavior.ts',
    'new public content file: src/content/lessons/oop-course-value-objects-and-entities.ts',
    'new public content file: src/content/lessons/system-course-api.ts',
    'new public content file: src/content/lessons/system-course-availability.ts',
    'new public content file: src/content/lessons/system-course-cache.ts',
    'new public content file: src/content/lessons/system-course-capacity.ts',
    'new public content file: src/content/lessons/system-course-consistency.ts',
    'new public content file: src/content/lessons/system-course-data.ts',
    'new public content file: src/content/lessons/system-course-evolution.ts',
    'new public content file: src/content/lessons/system-course-feed.ts',
    'new public content file: src/content/lessons/system-course-files.ts',
    'new public content file: src/content/lessons/system-course-load-balancing.ts',
    'new public content file: src/content/lessons/system-course-observability.ts',
    'new public content file: src/content/lessons/system-course-partition.ts',
    'new public content file: src/content/lessons/system-course-queues.ts',
    'new public content file: src/content/lessons/system-course-rate-limit.ts',
    'new public content file: src/content/lessons/system-course-recovery.ts',
    'new public content file: src/content/lessons/system-course-replication.ts',
    'new public content file: src/content/lessons/system-course-request-path.ts',
    'new public content file: src/content/lessons/system-course-requirements.ts',
    'new public content file: src/content/lessons/system-course-retries.ts',
    'new public content file: src/content/lessons/system-course-review.ts',
    'new public content file: src/content/lessons/system-course-shortener.ts',
    'new public content file: src/content/lessons/system-course-traffic.ts',
    'new public lessons record: aws-compute-choices',
    'new public lessons record: aws-object-and-block-storage',
    'new public lessons record: aws-relational-and-key-value-databases',
    'new public lessons record: aws-vpc-networking',
    'new public lessons record: aws-load-balancing-and-scaling',
    'new public lessons record: aws-monitoring-and-audit-logs',
    'new public lessons record: aws-infrastructure-as-code',
    'new public lessons record: aws-backups-and-recovery',
    'new public lessons record: aws-well-architected-tradeoffs',
    'new public lessons record: aws-serverless-event-flows',
    'new public lessons record: aws-static-website-architecture',
    'new public lessons record: aws-mini-project-architecture-review',
    'new public lessons record: aws-content-delivery-and-dns',
    'new public lessons record: aws-containers-and-deployment-choices',
    'new public lessons record: aws-secrets-and-encryption-controls',
    'new public lessons record: aws-cloud-incident-tabletop',
    'new public lessons record: system-design-latency-throughput-and-capacity',
    'new public lessons record: system-design-request-paths-and-api-contracts',
    'new public lessons record: system-design-data-modeling-and-access-patterns',
    'new public lessons record: system-design-load-balancing-and-stateless-services',
    'new public lessons record: system-design-caching-and-invalidation',
    'new public lessons record: system-design-replication-and-consistency',
    'new public lessons record: system-design-partitioning-and-hot-keys',
    'new public lessons record: system-design-queues-and-asynchronous-work',
    'new public lessons record: system-design-availability-and-failure-domains',
    'new public lessons record: system-design-observability-and-objectives',
    'new public lessons record: system-design-design-a-url-shortener',
    'new public lessons record: system-design-design-a-news-feed',
    'new public lessons record: system-design-design-a-file-sharing-service',
    'new public lessons record: system-design-design-review-and-tradeoffs',
    'new public lessons record: system-design-consistency-models-and-user-expectations',
    'new public lessons record: system-design-rate-limiting-and-fairness',
    'new public lessons record: system-design-schema-evolution-and-compatibility',
    'new public lessons record: system-design-disaster-recovery-review',
    'new public lessons record: oop-state-behavior-and-identity',
    'new public lessons record: oop-constructors-and-lifecycle',
    'new public lessons record: oop-value-objects-and-entities',
    'new public lessons record: oop-interfaces-and-contracts',
    'new public lessons record: oop-inheritance-and-substitution',
    'new public lessons record: oop-polymorphism',
    'new public lessons record: oop-cohesion-and-coupling',
    'new public lessons record: oop-dependency-inversion',
    'new public lessons record: oop-testing-object-behavior',
    'new public lessons record: oop-refactoring-safely',
    'new public lessons record: oop-strategy-and-policy-objects',
    'new public lessons record: oop-factories-and-construction',
    'new public lessons record: oop-events-and-observers',
    'new public lessons record: oop-mini-project-lending-model',
    'new public lessons record: oop-state-machines-and-lifecycle-rules',
    'new public lessons record: oop-domain-and-persistence-models',
    'new public course or project: aws-cloud-foundations',
    'new public course or project: aws-architecture-review',
    'new public course or project: system-design-foundations',
    'new public course or project: system-design-reading-list',
    'new public course or project: object-oriented-design-foundations',
    'new public course or project: oop-lending-model',
    'new public practice questions for aws',
    'new public practice questions for system-design',
    'new public practice questions for oop',
  ],
};

// The optional manifest allows regression tests to exercise the same logic
// against isolated fixture files, without changing the production approval.
export function filterApprovedPublicAdditions(problems, base, cwd, approval) {
  const releases = approval ? (Array.isArray(approval) ? approval : [approval]) :
    [approvedJavaRelease, approvedPythonRelease, approvedPythonCourseCompletion, approvedJavaCourseCompletion, approvedAiRelease, approvedCoursesExpansion, approvedCppRelease, approvedAwsRelease, approvedSystemDesignRelease, approvedOopRelease];
  for (const release of releases) {
    let matchesBase = base === release.base;
    const approvedTrees = [release.baseTree, ...(release.baseTrees ?? [])].filter(Boolean);
    if (!matchesBase && approvedTrees.length && /^[a-f0-9]{40}$/i.test(base)) {
      try { matchesBase = approvedTrees.includes(git(cwd, ['rev-parse', `${base}^{tree}`]).trim()); }
      catch { matchesBase = false; }
    }
    if (!matchesBase) continue;
    try {
      const filesMatch = Object.entries(release.files).every(([path, expected]) =>
        createHash('sha256').update(readFileSync(join(cwd, path))).digest('hex') === expected);
      if (!filesMatch) continue;
    } catch { continue; }
    const approved = new Set(release.allowed);
    return problems.filter(problem => !approved.has(problem));
  }
  return problems;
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
