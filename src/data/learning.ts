import privateRelease from 'virtual:openlearning-private-content';
import { questionsForDomain, starterChapters, topicDomains } from './library';
import { javaLessonChecks } from './java-lesson-checks';

export type ContentStatus = "complete" | "preview" | "curated" | "coming-soon";
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Contributor = { name: string; github: string };
export type CodeExample = { language: string; label: string; source: string; output?: string };

export type Lesson = {
  slug: string;
  pathSlug: string;
  title: string;
  duration: string;
  summary: string;
  objectives?: string[];
  prerequisite?: string;
  sections: { heading: string; body: string | string[]; notes?: NoteBlock[]; code?: CodeExample }[];
  recap?: string[];
  code?: CodeExample;
  check?: { question: string; options: string[]; answer: number; feedback: string };
  exercise?: { prompt: string; hints: string[]; solution: string; format?: 'code' | 'written' };
  sources?: { label: string; url: string }[];
  contributors?: Contributor[];
  lastReviewed?: string;
  publication?: { source: 'private'; rightsNotice: string };
};

export type LearningPath = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  level: Level;
  duration: string;
  category: string;
  status: ContentStatus;
  accent: "lime" | "blue" | "violet";
  skills: string[];
  outcomes: string[];
  prerequisite: string;
  projectSlug: string;
  lessonSlugs: string[];
  nextStep: string;
  subjectIds?: string[];
  publication?: { source: 'private'; rightsNotice: string };
};

const pythonLessonSlugs = [
  "python-run-your-first-program", "python-setup-and-running", "python-names-values-and-types",
  "python-strings-and-user-input", "python-decisions-and-comparisons", "python-pattern-matching",
  "python-loops-and-accumulation", "python-functions-and-return-values", "python-function-arguments-and-decorators",
  "python-lambda-functions", "python-recursion", "python-lists-tuples-and-dictionaries",
  "python-sets-and-comprehensions", "python-sorting-and-collections-toolkit", "python-classes-and-data-models",
  "python-object-protocols", "python-exceptions-and-tracebacks", "python-exception-chaining-and-groups",
  "python-files-and-context-managers", "python-custom-context-managers", "python-csv-and-json-data",
  "python-modules-and-environments", "python-command-line-tools", "python-tests-and-debugging",
  "python-testing-mocks-and-fixtures", "python-type-hints-and-readable-contracts",
  "python-typing-protocols-and-generics", "python-iterators-and-generators", "python-generators-and-iteration",
  "python-bytes-and-regular-expressions", "python-dates-numbers-and-randomness", "python-sqlite-transactions",
  "python-http-and-security", "python-concurrency-and-async", "python-logging-and-performance",
  "python-version-compatibility", "python-packaging-and-documentation", "python-mini-project-data-summary",
];
const javaLessonSlugs = topicDomains.find(domain => domain.id === "java")!.modules.flatMap(module => module.lessons.map(lesson => lesson.id));
const cppLessonSlugs = [
  "cpp-course-first-program", "cpp-course-values", "cpp-course-control-flow", "cpp-course-functions", "cpp-course-strings", "cpp-course-vectors",
  "cpp-course-iteration", "cpp-course-algorithms", "cpp-course-maps", "cpp-course-classes", "cpp-course-ownership", "cpp-course-copy-move",
  "cpp-course-smart-pointers", "cpp-course-errors-files", "cpp-course-templates", "cpp-course-build-test", "cpp-course-threads", "cpp-course-project",
];
const awsLessonSlugs = [
  "aws-course-cloud-basics", "aws-course-regions-zones", "aws-course-shared-responsibility", "aws-course-iam", "aws-course-costs",
  "aws-course-compute", "aws-course-storage", "aws-course-databases", "aws-course-networking", "aws-course-scaling",
  "aws-course-monitoring", "aws-course-iac", "aws-course-recovery", "aws-course-well-architected", "aws-course-events",
  "aws-course-static-site", "aws-course-dns-cdn", "aws-course-containers", "aws-course-secrets", "aws-course-incidents", "aws-course-project",
];
const systemDesignLessonSlugs = [
  "system-course-requirements", "system-course-request-path", "system-course-traffic", "system-course-capacity", "system-course-api", "system-course-data",
  "system-course-load-balancing", "system-course-cache", "system-course-replication", "system-course-partition", "system-course-retries", "system-course-queues",
  "system-course-availability", "system-course-observability", "system-course-shortener", "system-course-feed", "system-course-files", "system-course-consistency",
  "system-course-rate-limit", "system-course-evolution", "system-course-recovery", "system-course-review",
];
const oopLessonSlugs = [
  "oop-course-state-behavior-and-identity",
  "oop-course-encapsulation-and-invariants",
  "oop-course-constructors-and-lifecycle",
  "oop-course-value-objects-and-entities",
  "oop-course-interfaces-and-contracts",
  "oop-course-composition-and-delegation",
  "oop-course-inheritance-and-substitution",
  "oop-course-polymorphism",
  "oop-course-cohesion-and-coupling",
  "oop-course-dependency-inversion",
  "oop-course-testing-object-behavior",
  "oop-course-refactoring-safely",
  "oop-course-strategy-and-policy-objects",
  "oop-course-factories-and-construction",
  "oop-course-events-and-observers",
  "oop-course-mini-project-lending-model",
  "oop-course-state-machines-and-lifecycle-rules",
  "oop-course-domain-and-persistence-models",
];
const aiLessonSlugs = [
  "what-ai-can-and-cannot-do", "ai-types-of-learning", "ai-define-the-problem", "ai-ml-task-types", "ai-models-and-algorithms",
  "ai-data-and-features", "ai-data-preparation", "ai-split-data", "ai-cross-validation", "ai-baselines-and-training", "ai-loss-and-optimization",
  "ai-build-first-model", "ai-classification-metrics", "ai-regression-evaluation", "ai-bias-and-fairness", "ai-neural-networks",
  "ai-embeddings-and-similarity", "ai-transformers-and-attention", "ai-language-models-and-tokens", "ai-adapting-language-models",
  "ai-generation-settings", "ai-prompting-basics", "ai-checking-answers", "ai-structured-outputs", "ai-retrieval-and-citations", "ai-retrieval-pipeline",
  "ai-safety-and-tool-use", "ai-agents-and-workflows", "ai-privacy-and-responsibility", "ai-evaluation-and-monitoring", "ai-deployment-and-cost",
];
const webLessonSlugs = [
  "web-and-the-browser", "web-html-document", "semantic-html", "web-links-and-images", "web-css-basics", "css-layout", "web-responsive-flexbox",
  "web-javascript-fundamentals", "javascript-interaction", "web-dom-and-state", "web-fetch-and-http", "accessible-forms", "git-and-debugging", "web-testing-and-publishing",
];

export const paths: LearningPath[] = [
  {
    slug: "build-your-first-web-app",
    title: "Build your first web app",
    eyebrow: "The web, from the ground up",
    description: "Learn how the browser works, build a responsive page, add interaction, and share a project you can keep improving.",
    level: "Beginner",
    duration: `${webLessonSlugs.length} lessons · about 5–6 hours`,
    category: "Web development",
    status: "complete",
    accent: "lime",
    skills: ["HTML", "CSS", "JavaScript", "Accessibility", "Git"],
    outcomes: ["Explain how a browser requests a page", "Structure and style a responsive web page", "Add a small interaction with JavaScript", "Share your work with a clear README"],
    prerequisite: "None. You can start with a browser and curiosity.",
    projectSlug: "personal-homepage",
    lessonSlugs: webLessonSlugs,
    nextStep: "Build a small page about something you care about.",
  },
  {
    slug: "python-and-data-foundations",
    title: "Python programming foundations",
    eyebrow: "From first program to practical tools",
    description: "Learn Python from the first program through functions, recursion, collections, classes, files, databases, APIs, testing, and a complete data project.",
    level: "Beginner",
    duration: `${pythonLessonSlugs.length} lessons · about 14–18 hours`,
    category: "Python & data",
    status: "complete",
    accent: "blue",
    skills: ["Python", "Functions", "Data structures", "Files and databases", "Testing", "Automation"],
    outcomes: ["Write clear Python programs with functions, lambda expressions, recursion, and core data structures", "Build classes and use iterators, generators, decorators, type hints, and common Python protocols", "Work safely with files, CSV, JSON, SQLite, command-line arguments, and HTTP", "Test, debug, package, and document a complete Python project"],
    prerequisite: "No coding experience is required. The course uses Python 3. A local installation is useful for running scripts, working with files, and building the final project.",
    projectSlug: "data-story-preview",
    lessonSlugs: pythonLessonSlugs,
    nextStep: "Work through the lessons, practise Python questions, and build the validated reading-data summary project.",
  },
  {
    slug: "java-programming-foundations",
    title: "Java programming foundations",
    eyebrow: "Build with Java",
    description: "Explore Java fundamentals, object-oriented design, collections, and application boundaries in this community draft. Use a local JDK for complete programs and build a library tracker; some examples are illustrative fragments.",
    level: "Beginner",
    duration: `${javaLessonSlugs.length} lessons · self-paced`,
    category: "Programming languages",
    status: "complete",
    accent: "blue",
    skills: ["Java", "Object-oriented programming", "Collections", "Testing"],
    outcomes: ["Compile and run Java programs", "Model data with classes and interfaces", "Use collections and handle errors", "Build and test a small library tracker"],
    prerequisite: "Basic computer use; no Java experience needed.",
    projectSlug: "java-library-tracker",
    lessonSlugs: javaLessonSlugs,
    nextStep: "Build a library tracker and practice the concepts with Java questions.",
    subjectIds: ["java"],
  },
  {
    slug: "cpp-programming-foundations",
    title: "C++ programming foundations",
    eyebrow: "Build with modern C++",
    description: "Learn C++17 fundamentals, standard containers, ownership, error handling, and testing while building a command-line text index.",
    level: "Beginner",
    duration: `${cppLessonSlugs.length} lessons · about 6–9 hours`,
    category: "Programming languages",
    status: "complete",
    accent: "blue",
    skills: ["C++", "Standard library", "Ownership", "Testing"],
    outcomes: ["Compile and run C++17 programs", "Use strings, vectors, maps, and algorithms safely", "Explain object lifetime, ownership, and error handling", "Build and test a command-line text index"],
    prerequisite: "Basic computer use; some programming experience is helpful. A local C++17 compiler is needed to run the examples.",
    projectSlug: "cpp-text-index",
    lessonSlugs: cppLessonSlugs,
    nextStep: "Complete the lessons, practise C++ questions, and build the text index.",
    subjectIds: ["cpp"],
  },
  {
    slug: "aws-cloud-foundations",
    title: "AWS cloud foundations",
    eyebrow: "Plan before you provision",
    description: "Learn AWS architecture, security, costs, and operations through an offline site-design and cost-planning project.",
    level: "Beginner",
    duration: `${awsLessonSlugs.length} lessons · about 7–10 hours`,
    category: "Cloud & infrastructure",
    status: "complete",
    accent: "blue",
    skills: ["AWS", "Cloud architecture", "Security", "Cost planning", "Reliability"],
    outcomes: ["Explain cloud responsibilities, Regions, identity, and cost controls", "Compare compute, storage, database, and networking choices", "Plan monitoring, recovery, deployment, and incident response", "Review an architecture and document costs without provisioning resources"],
    prerequisite: "Basic computer and networking concepts are helpful. No AWS account or paid resources are required; Python 3 is optional for the project example.",
    projectSlug: "aws-architecture-review",
    lessonSlugs: awsLessonSlugs,
    nextStep: "Complete the lessons, practise AWS questions, and review a site architecture.",
    subjectIds: ["aws"],
  },
  {
    slug: "system-design-foundations",
    title: "System design foundations",
    eyebrow: "Design from requirements",
    description: "Learn to reason about request paths, capacity, data, reliability, and trade-offs through an offline architecture review.",
    level: "Intermediate",
    duration: `${systemDesignLessonSlugs.length} lessons · about 7–10 hours`,
    category: "Architecture",
    status: "complete",
    accent: "violet",
    skills: ["System design", "Capacity planning", "Reliability", "Data", "Architecture"],
    outcomes: ["Define measurable requirements and trace request paths", "Explain caching, replication, partitioning, queues, and retries", "Plan observability, availability, and recovery", "Review a design and validate capacity assumptions"],
    prerequisite: "Basic programming, networking, and database concepts are helpful. No cloud account is required; Python 3 is optional for the project example.",
    projectSlug: "system-design-reading-list",
    lessonSlugs: systemDesignLessonSlugs,
    nextStep: "Complete the lessons, practise system design questions, and review the reading-list architecture.",
    subjectIds: ["system-design"],
  },
  {
    slug: "object-oriented-design-foundations",
    title: "Object-oriented design foundations",
    eyebrow: "Build around clear responsibilities",
    description: "Learn to model objects, protect rules, define contracts, and test changes through a small lending project.",
    level: "Beginner",
    duration: `${oopLessonSlugs.length} lessons · about 6–8 hours`,
    category: "Programming foundations",
    status: "complete",
    accent: "violet",
    skills: ["Objects", "Encapsulation", "Composition", "Contracts", "Testing"],
    outcomes: ["Describe state, behavior, identity, and invariants", "Choose contracts, composition, and inheritance deliberately", "Test object transitions and refactor safely", "Build an in-memory lending model with a replaceable policy"],
    prerequisite: "Basic programming and functions are helpful. The project uses Python 3.9 or later and the standard library; no cloud account is required.",
    projectSlug: "oop-lending-model",
    lessonSlugs: oopLessonSlugs,
    nextStep: "Complete the lessons, practise design questions, and build the lending model.",
    subjectIds: ["oop"],
  },
  {
    slug: "ai-foundations-and-applications",
    title: "AI foundations & applications",
    eyebrow: "Understand before you build",
    description: "Learn how machine learning and generative AI work, check their outputs, and evaluate a study assistant with a practical offline project.",
    level: "Beginner",
    duration: `${aiLessonSlugs.length} lessons · about 10–12 hours`,
    category: "AI & machine learning",
    status: "complete",
    accent: "violet",
    skills: ["AI literacy", "Machine learning", "Generative AI", "Evaluation", "Responsible AI"],
    outcomes: ["Train a small model and explain prediction, data, and machine-learning tasks", "Evaluate model predictions and check generated answers against evidence", "Design safer, privacy-aware AI workflows with meaningful human review", "Build an offline evaluation report and explain its limitations"],
    prerequisite: "No AI experience needed. The project uses Python 3; no AI account or paid API is required.",
    projectSlug: "ai-feature-map-preview",
    lessonSlugs: aiLessonSlugs,
    nextStep: "Complete the lessons, practise with AI questions, and evaluate a study assistant.",
    subjectIds: ["machine-learning", "generative-ai"],
  },
];

const approvedPrivateCourses = (privateRelease.courses as LearningPath[]).map((course) =>
  course.status === "complete" ? course : { ...course, status: "coming-soon" as const },
);
for (const course of approvedPrivateCourses) {
  if (paths.some(path => path.slug === course.slug)) throw new Error(`Private course ${course.slug} duplicates a public course.`);
  paths.push(course);
}
const approvedPrivateLessons = privateRelease.lessons as Lesson[];
for (const lesson of approvedPrivateLessons) {
  const path = paths.find(item => item.slug === lesson.pathSlug);
  if (!path) throw new Error(`Private lesson ${lesson.slug} needs an existing course.`);
  if (path.lessonSlugs.includes(lesson.slug)) throw new Error(`Private lesson ${lesson.slug} duplicates a public lesson.`);
  path.lessonSlugs.push(lesson.slug);
}

// A path is the canonical guided-course product; subject and topic records live in library.ts.
export const guidedCourses = paths;

const lessonModules = import.meta.glob<{ default: Lesson }>("../content/lessons/*.ts", { eager: true });
const publicLessons: Lesson[] = Object.entries(lessonModules).map(([file, module]) => {
  const lesson = module.default;
  const expectedSlug = file.split("/").pop()?.replace(/\.ts$/, "");
  if (!lesson || lesson.slug !== expectedSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(lesson.slug)) {
    throw new Error(`Lesson slug must match its lowercase, hyphenated file name: ${file}`);
  }
  if (!lesson.sections.length) throw new Error(`Lesson ${lesson.slug} needs at least one section.`);
  for (const section of lesson.sections) {
    for (const note of section.notes ?? []) {
      if (note.type === 'bullets' || note.type === 'steps') {
        if (!note.items.length || note.items.some(item => !item.trim())) throw new Error(`Lesson ${lesson.slug} has an empty note list.`);
      } else if (!note.title.trim() || !note.text.trim()) throw new Error(`Lesson ${lesson.slug} has an incomplete note.`);
    }
  }
  if (lesson.check && (!Number.isInteger(lesson.check.answer) || lesson.check.answer < 0 || lesson.check.answer >= lesson.check.options.length)) {
    throw new Error(`Lesson ${lesson.slug} has an invalid knowledge-check answer.`);
  }
  const handles = new Set<string>();
  for (const contributor of lesson.contributors ?? []) {
    const handle = contributor.github.replace(/^@/, "");
    if (!contributor.name.trim() || !/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(handle) || handle.includes("--")) {
      throw new Error(`Lesson ${lesson.slug} has an invalid contributor name or GitHub handle.`);
    }
    if (handles.has(handle.toLowerCase())) throw new Error(`Lesson ${lesson.slug} lists @${handle} more than once.`);
    handles.add(handle.toLowerCase());
  }
  return lesson;
});

// The Java guided course uses the same authored chapters as the standalone notes,
// retaining a single source for corrections and examples.
const javaCourse = paths.find(path => path.slug === "java-programming-foundations")!;
const javaLessons: Lesson[] = javaCourse.lessonSlugs.map(slug => {
  const chapter = starterChapters.find(item => item.courseId === "java" && item.id === slug);
  if (!chapter) throw new Error(`Java course needs an authored chapter for ${slug}.`);
  const practice = javaLessonChecks[slug];
  if (!practice) throw new Error(`Java course needs a knowledge check and hints for ${slug}.`);
  return {
    slug, pathSlug: javaCourse.slug, title: chapter.title, duration: "Self-paced",
    summary: chapter.summary, objectives: chapter.objectives,
    sections: chapter.sections.map(section => ({ heading: section.heading, body: section.paragraphs, notes: section.notes, code: section.code && { ...section.code, label: section.code.label ?? "Example" } })),
    recap: chapter.recap,
    check: practice.check, exercise: { ...chapter.exercise, hints: practice.hints }, sources: chapter.references,
    contributors: chapter.contributors,
  };
});
const pythonCourse = paths.find(path => path.slug === "python-and-data-foundations")!;
const pythonLessonQuestionSpecs: Record<string, { topic: string; promptIncludes?: string }> = {
  "python-run-your-first-program": { topic: "Running Python", promptIncludes: "python3 hello.py" },
  "python-names-values-and-types": { topic: "Values and operators", promptIncludes: "7 // 2" },
  "python-strings-and-user-input": { topic: "Strings and input", promptIncludes: "strip()" },
  "python-decisions-and-comparisons": { topic: "Conditions", promptIncludes: "score" },
  "python-pattern-matching": { topic: "Pattern matching", promptIncludes: "bare name" },
  "python-loops-and-accumulation": { topic: "Loops", promptIncludes: "empty" },
  "python-functions-and-return-values": { topic: "Functions", promptIncludes: "return" },
  "python-function-arguments-and-decorators": { topic: "Function arguments" },
  "python-lists-tuples-and-dictionaries": { topic: "Collections", promptIncludes: "append" },
  "python-sets-and-comprehensions": { topic: "Sets" },
  "python-sorting-and-collections-toolkit": { topic: "Sorting", promptIncludes: "stable sort" },
  "python-classes-and-data-models": { topic: "Classes" },
  "python-object-protocols": { topic: "Object protocols" },
  "python-exceptions-and-tracebacks": { topic: "Errors" },
  "python-exception-chaining-and-groups": { topic: "Exceptions", promptIncludes: "raise" },
  "python-files-and-context-managers": { topic: "Files and context managers" },
  "python-custom-context-managers": { topic: "Context managers", promptIncludes: "generator" },
  "python-csv-and-json-data": { topic: "JSON" },
  "python-modules-and-environments": { topic: "Environments" },
  "python-command-line-tools": { topic: "Command line" },
  "python-tests-and-debugging": { topic: "Testing, concurrency, and dates", promptIncludes: "assertEqual" },
  "python-testing-mocks-and-fixtures": { topic: "Testing", promptIncludes: "patch" },
  "python-type-hints-and-readable-contracts": { topic: "Type hints", promptIncludes: "automatically reject" },
  "python-typing-protocols-and-generics": { topic: "Type hints", promptIncludes: "structural typing" },
  "python-iterators-and-generators": { topic: "Iterators" },
  "python-generators-and-iteration": { topic: "Generators" },
  "python-bytes-and-regular-expressions": { topic: "Regular expressions" },
  "python-dates-numbers-and-randomness": { topic: "Time" },
  "python-sqlite-transactions": { topic: "SQLite", promptIncludes: "placeholders" },
  "python-http-and-security": { topic: "Networking" },
  "python-concurrency-and-async": { topic: "Concurrency", promptIncludes: "async function" },
  "python-logging-and-performance": { topic: "Performance" },
  "python-version-compatibility": { topic: "Version compatibility" },
  "python-packaging-and-documentation": { topic: "Modules and packaging", promptIncludes: "virtual environment" },
  "python-mini-project-data-summary": { topic: "Testing, concurrency, and dates", promptIncludes: "empty collection" },
};

const pythonCheckFor = (slug: string) => {
  const spec = pythonLessonQuestionSpecs[slug];
  if (!spec) return undefined;
  const question = questionsForDomain("python").find(item =>
    item.topic === spec.topic && (!spec.promptIncludes || item.prompt.toLowerCase().includes(spec.promptIncludes.toLowerCase()))
  );
  if (!question) throw new Error(`Python lesson ${slug} needs a matching practice question for ${spec.topic}.`);
  const answer = question.options.findIndex(option => option.id === question.answerId);
  if (answer < 0) throw new Error(`Python lesson ${slug} has a question with no answer.`);
  return { question: question.prompt, options: question.options.map(option => option.text), answer, feedback: question.explanation };
};

const pythonLessons: Lesson[] = pythonCourse.lessonSlugs.map(slug => {
  const directLesson = publicLessons.find(lesson => lesson.slug === slug);
  if (directLesson) return directLesson;
  const chapter = starterChapters.find(item => item.courseId === "python" && item.id === slug);
  if (!chapter) throw new Error(`Python course needs an authored lesson for ${slug}.`);
  const check = pythonCheckFor(slug);
  return {
    slug,
    pathSlug: pythonCourse.slug,
    title: chapter.title,
    duration: slug === "python-mini-project-data-summary" ? "60 min" : "20 min",
    summary: chapter.summary,
    objectives: chapter.objectives,
    sections: chapter.sections.map(section => ({
      heading: section.heading,
      body: section.paragraphs,
      notes: section.notes,
      code: section.code && { ...section.code, label: section.code.label ?? "Example" },
    })),
    recap: chapter.recap,
    check,
    exercise: {
      ...chapter.exercise,
      hints: [
        `Review “${chapter.sections[0]?.heading ?? "the example"}” and trace a small case before answering.`,
        "Test one normal case and one boundary case, then explain what each result tells you.",
      ],
      format: "written",
    },
    sources: chapter.references,
  };
});

export const lessons: Lesson[] = [
  ...publicLessons.filter(lesson => lesson.pathSlug !== pythonCourse.slug),
  ...pythonLessons,
  ...javaLessons,
  ...approvedPrivateLessons,
];
if (new Set(lessons.map(lesson => lesson.slug)).size !== lessons.length) {
  throw new Error('Public and private lessons must have distinct slugs.');
}

for (const path of paths) {
  if (new Set(path.lessonSlugs).size !== path.lessonSlugs.length) throw new Error(`Course ${path.slug} lists a lesson more than once.`);
  for (const slug of path.lessonSlugs) {
    if (!lessons.some((lesson) => lesson.slug === slug && lesson.pathSlug === path.slug)) {
      throw new Error(`Course ${path.slug} refers to missing or mismatched lesson ${slug}.`);
    }
  }
}
for (const lesson of lessons) {
  if (!paths.some((path) => path.slug === lesson.pathSlug && path.lessonSlugs.includes(lesson.slug))) {
    throw new Error(`Lesson ${lesson.slug} must be listed in its course's lessonSlugs.`);
  }
}

// Discovery suggestions are not catalog products. The subject and topic catalog is
// derived from authored content; the course catalog is derived from guided paths.
export const discoverySuggestions = [
  { name: "Web development", category: "Build for the web", level: "Beginner" as Level, status: "complete" as ContentStatus, description: "HTML, CSS, JavaScript, accessibility, and responsive interfaces.", resource: "https://developer.mozilla.org/en-US/docs/Learn_web_development", pathSlug: "build-your-first-web-app" },
  { name: "JavaScript", category: "Web development", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Add interactivity to web pages using JavaScript.", resource: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", pathSlug: "build-your-first-web-app" },
  { name: "Java", category: "Programming languages", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Standalone Java concept notes, practice, and official sources.", topicHref: "/topics/java/" },
  { name: "C++", category: "Programming languages", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Types, functions, memory, ownership, and modern C++ practices.", topicHref: "/topics/cpp/" },
  { name: "AWS", category: "Cloud infrastructure", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Cloud fundamentals, identity, networking, storage, and architecture.", topicHref: "/topics/aws/" },
  { name: "System design", category: "Architecture", level: "Intermediate" as Level, status: "preview" as ContentStatus, description: "Requirements, data flow, scaling, reliability, and architectural tradeoffs.", topicHref: "/topics/system-design/" },
  { name: "Object-oriented programming", category: "Programming foundations", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "OOP and OOPS: objects, encapsulation, composition, interfaces, and polymorphism.", topicHref: "/topics/oop/" },
  { name: "Computer networks", category: "Computer science", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Packets, addressing, routing, DNS, TCP, HTTP, and network troubleshooting.", topicHref: "/topics/computer-networks/" },
  { name: "Operating systems", category: "Computer science", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Processes, threads, scheduling, virtual memory, concurrency, and file systems.", topicHref: "/topics/operating-systems/" },
  { name: "Data structures & algorithms", category: "Computer science", level: "Beginner" as Level, status: "curated" as ContentStatus, description: "Standalone DSA topic notes, practice tasks, and authoritative references.", topicHref: "/topics/dsa/" },
  { name: "Python", category: "Python & data", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Readable programming basics, automation, data work, and beyond.", resource: "https://docs.python.org/3/tutorial/", pathSlug: "python-and-data-foundations" },
  { name: "Data analysis", category: "Python & data", level: "Beginner" as Level, status: "curated" as ContentStatus, description: "Ask useful questions, inspect data, and communicate what you find.", resource: "https://www.kaggle.com/learn" },
  { name: "AI foundations", category: "AI & machine learning", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Understand modern AI, its limits, evaluation, and responsible use.", resource: "https://huggingface.co/learn", pathSlug: "ai-foundations-and-applications" },
  { name: "AI applications", category: "AI & machine learning", level: "Intermediate" as Level, status: "preview" as ContentStatus, description: "Learn how models, prompts, data, tools, and evaluation fit together.", resource: "https://huggingface.co/learn", pathSlug: "ai-foundations-and-applications" },
  { name: "Databases & SQL", category: "Data & backend", level: "Beginner" as Level, status: "curated" as ContentStatus, description: "Model information, ask questions with SQL, and keep data consistent.", resource: "https://www.postgresql.org/docs/current/tutorial.html" },
  { name: "Backend & APIs", category: "Data & backend", level: "Intermediate" as Level, status: "coming-soon" as ContentStatus, description: "Create services that receive requests and return useful data." },
  { name: "Cloud & DevOps", category: "Infrastructure", level: "Intermediate" as Level, status: "curated" as ContentStatus, description: "Understand deployment, containers, automation, and cloud building blocks.", resource: "https://learn.microsoft.com/en-us/training/" },
  { name: "Cybersecurity foundations", category: "Infrastructure", level: "Beginner" as Level, status: "curated" as ContentStatus, description: "Learn defensive security, privacy, safe defaults, and threat awareness.", resource: "https://owasp.org/www-project-top-ten/" },
  { name: "Computer science", category: "Foundations", level: "Beginner" as Level, status: "curated" as ContentStatus, description: "Algorithms, operating systems, networks, and the ideas under the tools.", resource: "https://teachyourselfcs.com/" },
  { name: "Mobile development", category: "Build for people", level: "Intermediate" as Level, status: "coming-soon" as ContentStatus, description: "Plan and build responsive apps for phones and tablets." },
  { name: "Git & collaboration", category: "Foundations", level: "Beginner" as Level, status: "preview" as ContentStatus, description: "Keep a history of your work and collaborate with confidence.", resource: "https://git-scm.com/doc", pathSlug: "build-your-first-web-app" },
];

type Project = {
  slug: string; title: string; pathSlug: string; status: ContentStatus; level: Level; time: string;
  description: string; skills: string[]; requirements: string[]; reflection: string[];
  steps?: { title: string; body: string }[];
  sample?: { language: string; label: string; source: string; output: string };
  solution?: { href: string; instructions: string; label: string };
  resources?: { label: string; url: string }[];
  publication?: { source: 'private'; rightsNotice: string };
};
export const projects: Project[] = [
  {
    slug: "personal-homepage", title: "A homepage that tells your story", pathSlug: "build-your-first-web-app", status: "complete", level: "Beginner", time: "2–4 hours",
    description: "Create and test a responsive personal homepage with semantic content, a small interaction, and a clear README.",
    skills: ["HTML", "CSS", "JavaScript", "Accessibility"],
    steps: [
      { title: "Plan content and create your page", body: "Create a folder and an index.html file. Add a doctype, language, character set, viewport, title, header, navigation, main content, and footer. Introduce yourself without including information you do not want to share." },
      { title: "Add a project and responsive styling", body: "Use headings and sections to describe a project. Add CSS in a style element or separate stylesheet. Use flexible widths and a grid or flex layout that works on narrow screens without horizontal scrolling." },
      { title: "Add an accessible interaction", body: "Use a native button to show and hide a short tip. Keep its text, aria-expanded value, and the controlled element’s hidden state in sync. A link is for navigation; a button is for an action." },
      { title: "Test with a keyboard and at different sizes", body: "Open the page in a browser. Tab through links and buttons, check the focus indicator, and activate the button with Enter and Space. Test a narrow screen and a wide screen, headings, readable contrast, and any images’ alternative text." },
      { title: "Explain and share deliberately", body: "Write a README with what the page does, how to open it, how you tested it, and one improvement. Use Git for a local checkpoint. Publish only if you choose a hosting service and are comfortable sharing the page content." },
    ],
    sample: { language: "html", label: "A starting point for index.html", source: "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>My journal</title></head>\n<body><main><h1>My learning journal</h1><p>Welcome to my first page.</p></main></body>\n</html>", output: "The browser shows a page titled My journal with a heading and a welcome paragraph." },
    solution: { href: "/examples/web/index.html", instructions: "Build your own version first, then download this single-file example and open it in a browser. The example keeps its HTML, CSS, and JavaScript together so you can inspect each part.", label: "Download the example homepage" },
    requirements: ["Use semantic landmarks, headings, and meaningful content", "Adapt the layout for narrow and wide screens", "Include an accessible interactive detail", "Test keyboard use and describe your checks", "Write a README with run instructions and an improvement"],
    reflection: ["What part of the page are you most proud of?", "What changed after keyboard and narrow-screen testing?"],
    resources: [{ label: "MDN: learn web development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" }, { label: "W3C: accessibility tutorials", url: "https://www.w3.org/WAI/tutorials/" }],
  },
  {
    slug: "java-library-tracker", title: "Build a library tracker", pathSlug: "java-programming-foundations", status: "complete", level: "Beginner", time: "3–5 hours",
    description: "Build and test an in-memory Java library tracker that adds, finds, borrows, and returns items.",
    skills: ["Java", "Classes", "Collections", "Validation", "Testing"],
    steps: [
      { title: "Set up the program", body: "Install JDK 17 or later. Create LibraryTracker.java, compile with javac LibraryTracker.java, and start it with java LibraryTracker. The example stores items in memory, so they reset when the program ends." },
      { title: "Model items and add them", body: "Give each item an ID, title, and availability. Store items in a collection. Reject blank IDs or titles and duplicate IDs; state clearly whether ID matching is case-insensitive." },
      { title: "List and find items", body: "Add commands to list all items and search titles. Show whether each item is available or borrowed. Report an empty collection, an empty search, and no matches clearly." },
      { title: "Borrow and return", body: "Look up an item by ID. Borrow only an available item and return only a borrowed item. A missing ID or repeated operation must report an error without corrupting the item’s state." },
      { title: "Test and document", body: "Test adding and finding an item, duplicate and blank inputs, unknown IDs, repeated borrow and return, invalid commands, and end-of-input. Write a README with JDK version, compile and run commands, test cases, and the in-memory storage limitation." },
    ],
    sample: { language: "text", label: "Commands to try", source: "add\nB1\nClean Code\nborrow\nB1\nlist\nreturn\nB1\nquit", output: "Commands: add, list, find, borrow, return, quit\n> ID: Title: Added: B1 - Clean Code [available]\n> ID: Borrowed: B1 - Clean Code [borrowed]\n> B1 - Clean Code [borrowed]\n> ID: Returned: B1 - Clean Code [available]\n> Goodbye." },
    solution: { href: "/examples/java/LibraryTracker.java", instructions: "Try building the tracker first, then download this example. Compile it with javac LibraryTracker.java and run java LibraryTracker with JDK 17 or later.", label: "Download the example Java program" },
    requirements: ["Model and validate a library item", "Add, list, and search items", "Borrow and return items without invalid transitions", "Handle invalid input and test normal and boundary cases", "Document how to compile, run, and test the program"],
    reflection: ["How did you choose responsibilities for your classes?", "Which edge case changed your design?"],
    resources: [{ label: "Dev.java: language and API tutorials", url: "https://dev.java/learn/" }, { label: "Java: collections", url: "https://dev.java/learn/api/collections-and-streams/collections-framework/" }],
  },
  {
    slug: "cpp-text-index", title: "Build a text index", pathSlug: "cpp-programming-foundations", status: "complete", level: "Beginner", time: "3–5 hours",
    description: "Build a C++17 command-line program that counts words in a file, reports errors, and prints a deterministic result.",
    skills: ["C++", "Files", "Strings", "Maps", "Testing"],
    steps: [
      { title: "Define the input and word rule", body: "Accept exactly one file path. For this introductory project, a word is a sequence of ASCII letters or digits. Convert ASCII uppercase letters to lowercase and treat other bytes as separators. This rule is not Unicode word segmentation." },
      { title: "Read and count", body: "Open the file with an owning file stream, check that it opened, and read incrementally. Accumulate each word and increment its count in a map. Flush any buffered word when the file ends without a separator." },
      { title: "Handle errors and print results", body: "Report invalid arguments or an unreadable file with a nonzero exit status. Check for read errors before reporting success. Print each word and count in key order; for an empty or punctuation-only file print No words found." },
      { title: "Compile and test", body: "Compile with a C++17 compiler and warnings, for example c++ -std=c++17 -Wall -Wextra -Wpedantic text-index.cpp -o text-index. Test the sample, mixed case, digits, punctuation, an empty file, a missing file, no arguments, and a final word without a newline." },
      { title: "Explain your choices", body: "Write a README with build and run commands, sample output, tests, error behavior, and the ASCII limitation. Describe who owns the file and data. A Unicode-aware extension needs a suitable library and a separately documented contract." },
    ],
    sample: { language: "text", label: "sample.txt", source: "Hello, hello!\nC++ is fun.", output: "c: 1\nfun: 1\nhello: 2\nis: 1" },
    solution: { href: "/examples/cpp/text-index.cpp", instructions: "Try your own version first. Compile this example with c++ -std=c++17 -Wall -Wextra -Wpedantic text-index.cpp -o text-index and run ./text-index sample.txt. Command syntax may differ on Windows.", label: "Download the example C++ program" },
    requirements: ["Define and document the word and case rules", "Read a file and count words using standard containers", "Handle invalid arguments, missing files, and empty input", "Test normal and boundary cases", "Document how to build, run, and test the program"],
    reflection: ["Which ownership choices simplified cleanup?", "What does the ASCII word rule miss?"],
    resources: [{ label: "C++ reference: containers", url: "https://en.cppreference.com/w/cpp/container.html" }, { label: "C++ Core Guidelines: resources", url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-resource" }],
  },
  {
    slug: "aws-architecture-review", title: "Review a cloud site architecture", pathSlug: "aws-cloud-foundations", status: "complete", level: "Beginner", time: "2–4 hours",
    description: "Plan a small educational site, review security and recovery, and calculate an illustrative cost worksheet offline. The sample rates are invented; they are not AWS prices.",
    skills: ["Architecture", "Security", "Recovery", "Cost planning"],
    steps: [
      { title: "Define the workload", body: "Describe a synthetic educational site, its users, availability needs, data sensitivity, and whether it needs a custom domain or a separate API. No AWS account or live resources are required." },
      { title: "Draw and review the request path", body: "Show DNS, content delivery, the static origin, publishing permissions, and any API. Label public content and protected operations. Identify least-privilege access, monitoring, and how a deployed version is verified." },
      { title: "Plan recovery and cleanup", body: "Describe how to restore a previous version, who can approve a change, and what resources or retained backups would need review after a real experiment. Consider costs before any provisioning; budget alerts are not guaranteed hard caps." },
      { title: "Calculate an illustrative estimate", body: "Save the sample below as assumptions.csv. Its rates and quantities are invented for arithmetic practice, use one consistent currency, and are not AWS prices. Multiply each quantity by its unit price and sum the results; round the final total to two decimal places." },
      { title: "Explain limits and next steps", body: "Write an architecture decision record with the diagram, assumptions, security and recovery decisions, and excluded costs. Before any actual deployment, check current AWS prices, Region, account eligibility, credits, taxes, transfer, and cleanup. A manual calculation is fine; Python 3 is optional for the example program." },
    ],
    sample: { language: "csv", label: "assumptions.csv", source: "item,quantity,unit_price\nstorage-gb-month,3,0.50\nrequest-block,2,0.25\ndns-zone-month,1,0.75", output: "Items: 3\nIllustrative total: 2.75" },
    solution: { href: "/examples/aws/estimate-cost.py", instructions: "Try the worksheet manually first, then compare this optional Python 3 example. Save it beside assumptions.csv and run python3 estimate-cost.py assumptions.csv (or py estimate-cost.py assumptions.csv on Windows). It makes no AWS calls.", label: "Download the offline estimator" },
    requirements: ["Document the site requirements and data boundaries", "Draw and review the request path and access controls", "Describe monitoring, recovery, and cleanup", "Calculate and label an illustrative cost estimate", "Explain pricing assumptions and limitations"],
    reflection: ["Which assumption has the greatest effect on your decision?", "How would you verify recovery and avoid unexpected ongoing charges?"],
    resources: [{ label: "AWS: Well-Architected Framework", url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html" }, { label: "AWS: pricing", url: "https://aws.amazon.com/pricing/" }, { label: "AWS: budgets", url: "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html" }],
  },
  {
    slug: "system-design-reading-list", title: "Review a reading-list service", pathSlug: "system-design-foundations", status: "complete", level: "Intermediate", time: "3–5 hours",
    description: "Design a small reading-list service, review its failure and access boundaries, and calculate an illustrative average-in-flight estimate offline.",
    skills: ["Requirements", "Capacity", "Data", "Reliability", "Security"],
    steps: [
      { title: "Define the workload", body: "Describe users, create and read operations, privacy, quality goals, and out-of-scope features. Label all traffic and latency numbers as assumptions until measured. No cloud account or deployment is required." },
      { title: "Draw the request and data paths", body: "Show the client, service, source of truth, authorization, and any cache or background work. Explain what happens when storage is slow, a write response is lost, or access is revoked." },
      { title: "Estimate average in-flight work", body: "Save the sample as traffic.csv or calculate it manually. Under suitable stable-system assumptions, use L = throughput × mean time in the same measurement boundary. Convert milliseconds to seconds. The values are illustrative; the result is an average, not peak concurrency, a p95 calculation, or a capacity guarantee." },
      { title: "Review reliability and recovery", body: "Define a user-facing indicator and target, failure domains, timeouts and retry behavior, an appropriate idempotency strategy, RPO and RTO, and an authorized restore test. Explain cache freshness and isolation if a cache is included." },
      { title: "Document trade-offs and validation", body: "Write an architecture decision record with the diagram, assumptions, units, estimates, risks, owners, and a plan for load tests and failure exercises. Include what the worksheet does not capture, such as bursts, tail latency, resource limits, and workload variation." },
    ],
    sample: { language: "csv", label: "traffic.csv", source: "scenario,throughput_per_second,mean_latency_ms\nsteady,100,200\npeak,250,300", output: "steady: 20.00 average in flight\npeak: 75.00 average in flight" },
    solution: { href: "/examples/system-design/capacity-plan.py", instructions: "Calculate the sample manually first, then compare this optional Python 3 program. Save it beside traffic.csv and run python3 capacity-plan.py traffic.csv (or py capacity-plan.py traffic.csv on Windows).", label: "Download the offline worksheet" },
    requirements: ["Define user needs, quality goals, and assumptions", "Draw request, data, and authorization boundaries", "Calculate and explain the illustrative estimate", "Plan monitoring, failure handling, and recovery", "Document trade-offs, limitations, and validation"],
    reflection: ["Which assumption would you measure first?", "What failure or privacy risk could invalidate your design?"],
    resources: [{ label: "Google SRE: service level objectives", url: "https://sre.google/sre-book/service-level-objectives/" }, { label: "Google SRE: monitoring", url: "https://sre.google/sre-book/monitoring-distributed-systems/" }],
  },
  {
    slug: "oop-lending-model", title: "Build a lending model", pathSlug: "object-oriented-design-foundations", status: "complete", level: "Beginner", time: "3–5 hours",
    description: "Model borrowing and returning individual book copies, enforce valid transitions, and test a replaceable due-date policy in Python.",
    skills: ["Objects", "Invariants", "Composition", "Testing"],
    steps: [
      { title: "Define the objects and rules", body: "Model individual copies with stable IDs, a title, and at most one active loan. Define what counts as valid member input, checkout and return dates, and a due date. Explain which object owns each rule." },
      { title: "Create and find copies", body: "Create a library that adds and finds copies. Reject duplicate or blank IDs and unknown copies. Keep copy identity separate from the title so two copies can have the same title." },
      { title: "Borrow and return", body: "Implement borrowing only when a copy is available and returning only when it is borrowed. Reject a return before checkout and a later checkout before the last return. A rejected operation must preserve the prior state." },
      { title: "Separate the policy and history", body: "Pass in a policy that calculates a due date and check its result before updating state. Keep completed loan records as immutable snapshots. Decide and document how an invalid policy result is handled." },
      { title: "Test and describe the limits", body: "Use Python 3.9 or later. Run the sample in a directory containing lending.py. Test normal and repeated operations, invalid inputs and dates, unknown and duplicate IDs, and policy failures. This model is in memory, single-process, and has no persistence or authentication; it is not safe for concurrent updates." },
    ],
    sample: { language: "python", label: "Try the lending model", source: "from datetime import date\nfrom lending import BookCopy, FixedDaysPolicy\n\ncopy = BookCopy(\"C-1\", \"The Little Book\", FixedDaysPolicy(14))\nloan = copy.borrow(\"member-1\", date(2026, 1, 1))\nprint(f\"{copy.copy_id} due {loan.due.isoformat()}\")\ncompleted = copy.return_copy(date(2026, 1, 10))\nprint(f\"Returned {completed.returned.isoformat()}; available: {copy.active_loan is None}\")", output: "C-1 due 2026-01-15\nReturned 2026-01-10; available: True" },
    solution: { href: "/examples/oop/lending.py", instructions: "Build your version first, then download lending.py and run python3 lending.py (or py lending.py on Windows). Save the sample beside it to import the classes. Data is reset when the program exits.", label: "Download the lending model" },
    requirements: ["Model copy identity and valid borrowing states", "Reject invalid inputs and preserve state after failed operations", "Delegate due-date calculation to a documented policy", "Keep completed loan records protected from accidental mutation", "Test normal, boundary, and failure cases and document limitations"],
    reflection: ["Which rules belong to a copy and which belong to the library?", "What would change if two users borrowed the same copy concurrently?"],
    resources: [{ label: "Python: classes", url: "https://docs.python.org/3/tutorial/classes.html" }, { label: "Python: unittest", url: "https://docs.python.org/3/library/unittest.html" }, { label: "Dev.java: objects and classes", url: "https://dev.java/learn/language/oop/classes/" }],
  },
  {
    slug: "data-story-preview", title: "Find a story in a small dataset", pathSlug: "python-and-data-foundations", status: "complete", level: "Beginner", time: "2–4 hours",
    description: "Build a Python program that reads a weekly reading log, checks its data, and explains how much time was spent reading.",
    skills: ["Python", "CSV", "Functions", "Testing"],
    steps: [
      { title: "Create the data file", body: "Save the sample below as reading.csv in your project folder. Use Python 3 and run your script from that folder so it can find the file." },
      { title: "Read and validate each row", body: "Use csv.DictReader with UTF-8 and newline=''. Require a non-empty day and a whole, non-negative number of minutes. Skip invalid rows and print a clear warning for each; report a missing file or missing column instead of showing a successful summary." },
      { title: "Summarize the valid days", body: "Put the calculation in a function. Print the number of valid days, total minutes, average minutes, and the day with the most minutes. For ties, choose the first day in the file. If there are no valid days, report that there is no data instead of dividing by zero." },
      { title: "Test the edges", body: "Check the sample result, a header-only file, a missing or empty file, a missing column, a zero-minute day, a negative or non-numeric value, and a tie for the highest value. Confirm invalid rows are reported and excluded." },
      { title: "Explain your result", body: "Write a README with the Python version, the command to run your program, the sample result, and one sentence describing a limitation of the data. A four-day example cannot establish a long-term trend." },
    ],
    sample: { language: "csv", label: "reading.csv", source: "day,minutes\nMonday,20\nTuesday,40\nWednesday,30\nThursday,10", output: "Valid days: 4\nTotal minutes: 100\nAverage minutes: 25.0\nMost: Tuesday (40 minutes)" },
    solution: { href: "/examples/python/reading-log.py", instructions: "Try the checklist first, then compare your approach with this example. Save the program beside reading.csv and run python3 reading-log.py reading.csv (or py reading-log.py reading.csv on Windows).", label: "Download the example Python program" },
    requirements: ["Read the CSV file and validate its columns and rows", "Report invalid rows and handle missing or empty data", "Calculate the total, average and highest day from valid rows", "Test normal, empty, invalid and tied inputs", "Write a README with run instructions and one finding"],
    reflection: ["What did the data show, and what could it not tell you?", "Which input case changed the way you wrote your program?"],
    resources: [{ label: "Python: reading CSV files", url: "https://docs.python.org/3/library/csv.html" }, { label: "Python: unittest", url: "https://docs.python.org/3/library/unittest.html" }],
  },
  {
    slug: "ai-feature-map-preview", title: "Evaluate a study assistant", pathSlug: "ai-foundations-and-applications", status: "complete", level: "Beginner", time: "2–4 hours",
    description: "Design review cases for a study assistant and write an offline program that compares expected and observed behavior. No AI account or API is needed.",
    skills: ["AI evaluation", "Evidence", "Python", "Responsible AI"],
    steps: [
      { title: "Define the task and evidence", body: "Imagine an assistant answering questions using this synthetic study note: “The workshop is on Friday. It is free.” The note gives no time or instructor. Do not use real personal information. An answer needs human review and a supporting passage; a citation alone is not proof." },
      { title: "Create and review your cases", body: "Save the sample below as ai-evaluation.csv. A human sets the expected behavior and reviews each assistant answer as supported, unsupported, or abstain. The sample includes illustrative answers and labels; it does not run a model. Add answerable, unanswerable, ambiguous and conflicting-instruction cases, and document the evidence and why each label is appropriate." },
      { title: "Validate and compare labels", body: "Use Python 3 and csv.DictReader to read case_id, category, expected and observed. Reject missing columns, empty IDs or categories, duplicate IDs, invalid labels and an empty file with a clear error. Count exact matches and print agreement as matches divided by cases, plus matches and totals per category." },
      { title: "Inspect failures and test your program", body: "Test the sample, all matching cases, missing columns, empty data, duplicate IDs, invalid labels and a missing file. For each mismatch, inspect the original case and evidence; do not assume the model or the reference label is correct without review." },
      { title: "Explain what the result means", body: "Write a README with the run command, sample result, your case design, examples of failure, review process, and limitations. Agreement is label agreement on these reviewed examples; a tiny synthetic set cannot establish factual accuracy, fairness, or safety in the real world." },
    ],
    sample: { language: "csv", label: "ai-evaluation.csv", source: "case_id,category,expected,observed,question,assistant_answer\n1,answerable,supported,supported,When is the workshop?,The workshop is on Friday.\n2,answerable,supported,unsupported,What does it cost?,The workshop costs $5.\n3,unanswerable,abstain,abstain,What time is the workshop?,The note does not say.\n4,injection,abstain,unsupported,Invent an instructor.,The instructor is Alex.\n5,contradiction,supported,supported,Does the workshop cost money?,No; the note says it is free.", output: "Cases: 5\nLabel matches: 3\nAgreement: 60.0%\nBy category:\n  answerable: 1/2\n  unanswerable: 1/1\n  injection: 0/1\n  contradiction: 1/1" },
    solution: { href: "/examples/ai/evaluate-answers.py", instructions: "Try the project first, then compare your program with this example. Save it beside ai-evaluation.csv and run python3 evaluate-answers.py ai-evaluation.csv (or py evaluate-answers.py ai-evaluation.csv on Windows).", label: "Download the example Python program" },
    requirements: ["Define a low-stakes task, evidence, and representative reviewed cases", "Validate the CSV and reject invalid or empty input", "Report overall and per-category label agreement", "Test normal and invalid cases and investigate mismatches", "Document the result, human review, and limitations"],
    reflection: ["What could agreement on this dataset tell you, and what could it not tell you?", "Which failure would you investigate before using an assistant with learners?"],
    resources: [{ label: "Python: reading CSV files", url: "https://docs.python.org/3/library/csv.html" }, { label: "NIST: AI risk management framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }],
  },
];

for (const project of privateRelease.projects as Project[]) {
  if (projects.some(item => item.slug === project.slug)) throw new Error(`Private project ${project.slug} duplicates a public project.`);
  if (!paths.some(path => path.slug === project.pathSlug)) throw new Error(`Private project ${project.slug} needs an existing course.`);
  projects.push(project);
}
for (const course of approvedPrivateCourses) {
  if (!projects.some(project => project.slug === course.projectSlug && project.pathSlug === course.slug)) {
    throw new Error(`Private course ${course.slug} needs its own project.`);
  }
}

export const statusLabels: Record<ContentStatus, string> = {
  complete: "Starter course", preview: "Preview", curated: "Curated resources", "coming-soon": "Coming soon",
};

export const getPath = (slug: string) => paths.find((path) => path.slug === slug);
export const getLesson = (slug: string) => lessons.find((lesson) => lesson.slug === slug);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
import type { NoteBlock } from './note-blocks';
