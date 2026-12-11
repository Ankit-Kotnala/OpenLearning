# OpenLearning content program

This is a maintained publishing plan, not a claim to cover every technology or to have completed every planned lesson. Read the [platform research](platform-analysis.md) for observed patterns and source links. Run `npm run library:check` for the current inventory.

## What learners receive

The learning catalog has three distinct levels:

1. **Subjects**: broad domains such as Python, Java, and AWS. Learners choose a subject before browsing its concepts.
2. **Topics**: standalone authored notes about one concept. Each can be read independently and may include examples, practice, recap, and sources. Planned concepts remain marked as in development until their teaching content is authored.
3. **Courses**: guided sequences with ordered lessons, progress, outcomes, and an application or checkpoint.

Study guides, practice, and projects support these products. A subject page is an index of topics; it does not have a chapter sequence or subject-wide progress. Course discovery links to the separate course catalog. Original topic pages use section navigation and related-topic links, while course lessons keep their ordered course navigation.

## Curriculum scope and order

The registry covers 29 subjects, from programming and classical computer science through modern frameworks, cloud infrastructure, data engineering, machine learning, and generative AI. The historical curriculum schema records subject outlines, concepts, objectives, practice tasks, and primary references in `content-library/curriculum.json`. Authored standalone notes are in `content-library/lesson-drafts.json`. See the [generated inventory](library-inventory.md) and [expansion evidence](knowledge-expansion.md) for the exact scope and remaining gaps.

- **Programming foundations**: Python or Java/C++, then control flow, functions, collections, debugging, tests, files, and small projects. Teach OOP with examples across languages, and explain composition and interfaces alongside inheritance.
- **Computer science foundations**: DSA, networks, and operating systems. Connect complexity to measured workloads; connect processes, memory, and sockets to code learners can inspect.
- **Building services**: SQL and web foundations, then APIs, state, security, and deployment. Teach data integrity and failure handling before large architecture diagrams.
- **Architecture and cloud**: system design after foundational programming, data, and networks. AWS follows the same ideas through identity, VPCs, compute, storage, observability, and cost-aware operations.

These are helpful connections, not mandatory gates. Learners can open any available topic. Course pages explain helpful background and may link to standalone topic notes.

## Standard lesson format

Each topic note and guided course lesson should follow the shared note pattern and contain, as appropriate:

1. A concrete goal and helpful prior knowledge.
2. A short explanation of one idea, with meaningful headings.
3. A worked example, setup instructions, and expected output where appropriate.
4. A misconception or failure case, explaining why it happens.
5. A knowledge check with explanatory feedback.
6. A practical task, progressive hints, and an example solution.
7. A recap and references. Topic notes link to related concepts without a required order; course lessons may include the next lesson. Record review state and contributor credit accurately.

Show code in copyable blocks. Do not promise that a code block runs in the browser unless a real runtime is connected. Large diagrams, long outputs, optional depth, and solutions belong behind deliberate controls or further-reading links.

## Free access and reading material

Core explanations, practice prompts, references, progress, and original PDF guides remain readable without payment. Sign-in adds account sync. AWS reading is free; a cloud-provider resource is not automatically free. Any future live cloud lab must explain account requirements, potential charges, cleanup steps, and a local or conceptual alternative before a learner starts it.

Study books provide a substantial first pass through eight subjects. They include connected explanations, original diagrams, code and worked examples, exercises with solutions, assessments, glossaries, primary references, and selected video links. Each states its scope and version assumptions. The repository keeps editable structured sources and a reproducible PDF/HTML generator; source and artifact checks run before publication. PDF links preserve the GitHub Pages base path and remain static files. See [the authoring prompt](deep-study-guide-brief.md) and [book production instructions](../../study-guides/README.md).

Third-party books remain at their author/publisher URLs unless explicit distribution permission and attribution requirements have been checked. The resource registry records rights separately for each title. Free-to-read, open-source, noncommercial-only, and public-domain are different states. In particular, OSTEP's authors request that instructors link their chapters instead of copying them locally. Original OpenLearning material follows `CONTENT_LICENSE.md`; that license does not relicense external books.

## Editorial pipeline

**Research → outline → original draft → technical review → learner review → published lesson → maintenance.**

- Research records the primary references and concrete learning outcomes.
- A draft is useful teaching text but does not imply technical or learner review is complete.
- Technical review runs examples, checks quiz answers, verifies versions, and validates external references.
- Learner review checks prerequisites, reading flow, unclear jargon, keyboard navigation, and small screens.
- Publication promotes a draft into the topic catalog only after it reads as a standalone note. Course lessons stay in their ordered course and receive course progress and previous/next links.
- Maintenance responds to corrections and checks fast-changing sources such as AWS more frequently than stable foundational topics.

Publish programming and CS foundations first, then deeper projects, then advanced distributed systems and cloud labs. Prefer a coherent sequence of reviewed lessons over a large count of thin pages. Retain contributor names through promotion and credit substantive edits on the lesson.

## Storage and delivery

Git-backed JSON and lesson files are the reviewable source of truth. Astro builds the public site into static HTML for GitHub Pages. MongoDB is reserved for runtime account data: `users`, `progress`, `email_tokens`, and `auth_rate_limits`.

The `learning_*` MongoDB collections were an imported editorial mirror, but the current site and account API do not read them. Keep curriculum, questions, drafts, resources, and study-guide metadata in Git where changes can be reviewed and published with the site. The `server/scripts/cleanup-content-mirrors.mjs` utility inventories those eight exact collections by default; its apply mode first writes and verifies a private Extended JSON backup, then drops only those mirrors. It never targets account or progress data. A future editorial database should be introduced only alongside a feature that reads and maintains it.

## Quality checks and future work

Run the library validator, application tests, type checks, and static build before publishing. Check PDFs for usable links, pagination, and small text. Review the new routes under `/OpenLearning/`, including direct entry, search, keyboard navigation, downloads, and narrow screens.

Future work includes full lesson conversion for each roadmap, more reviewed exercises, runnable programming sandboxes, and a contributor-facing editorial queue. These features are planned; the initial resource collection does not claim to implement them.

The [learning experience brief](learning-experience-brief.md) describes the implemented reading and practice workflow. Current attempts, filters, and question position save in browser storage separately for guests and each signed-in account. Correct MCQ completion, read topics, and completed course lessons use the existing progress service; topic reading does not advance a course.
