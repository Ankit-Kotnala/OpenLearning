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

// The optional manifest allows regression tests to exercise the same logic
// against isolated fixture files, without changing the production approval.
export function filterApprovedPublicAdditions(problems, base, cwd, approval) {
  const release = approval ?? [approvedJavaRelease, approvedPythonRelease, approvedAiRelease, approvedCoursesExpansion, approvedCppRelease, approvedAwsRelease].find(item => item.base === base);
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
