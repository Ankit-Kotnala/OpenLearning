# Subjects, topics, and courses

This standard defines a three-level learning catalog. **Subjects** help people choose an area. **Topics** are standalone concept notes. **Courses** are guided sequences. Keep these promises distinct in content, routes, navigation, progress, and copy.

## Subjects: the first-level browse choice

A subject is a domain or technology area such as Python, Java, AWS, web development, or operating systems. It groups related topic notes so learners can find the concept they need. A subject page is an index, not a course: it has no chapter tree, required order, or subject-wide completion meter.

The current subject records come from `content-library/curriculum.json` through `domainProducts` in `src/data/catalog.ts`. The source retains historical `courses` and `courseId` field names; use **subject** or **domain** in new product-facing language.

## Topics: standalone concept notes

A topic explains one bounded concept and can be understood without reading another topic first. A topic may contain internal article sections, examples, practice, a recap, and references. These sections organize one note; they are not nested topics or a sequence of chapters.

Examples include **Names, values, and types** within Python, **Collections** within Java, and **Identity and access** within AWS. Keep adjacent concepts connected with optional related-topic links. Never label these links “next lesson” or imply that learners must follow them in order.

Only authored notes in `content-library/lesson-drafts.json` are linked as readable topics. Curriculum concepts without an authored explanation remain visible as **In development** on their subject page and do not open an empty or outline-only note. The catalog adapter in `src/data/catalog.ts` exports these notes as `topicProducts` and checks that each has explanation sections, a practice prompt, and a worked answer.

Canonical routes:

- `/topics/` — choose a subject.
- `/topics/{subject}/` — browse standalone notes and clearly marked concepts in development.
- `/topics/{subject}/{topic}/` — read one authored topic note.

Use topic language in the interface: **subject**, **topic**, **note**, **read**, **review**, and **related topics**. Do not call topic pages courses, chapters, or lessons.

## Courses: guided programs

A course is an intentional learning journey. It has a clear learner, prerequisites, ordered lessons, outcomes, an estimated commitment, and an application or meaningful checkpoint. Learners should understand why one lesson follows another and what they will be able to do at the end.

Examples include **Build your first web app**, **Python and data foundations**, and **AI foundations & applications**. Guided courses are sourced from `paths` in `src/data/learning.ts` through `courseProducts` in `src/data/catalog.ts`. Their routes are `/paths/{course}/` and `/learn/{lesson}/`.

Use course language in the interface: **guided course**, **lesson**, **start**, **continue**, **course outcomes**, and **course project**. Show sequence and course completion only in the course experience. Course lessons can link to related standalone notes, but the subject index does not inherit course order or progress.

## Placement rules

1. If a learner can choose a concept and understand it on its own, publish it as a **Topic** under a **Subject**.
2. If the author defines a meaningful sequence toward stated outcomes, with a planned commitment and application or checkpoint, publish it as a **Course**.
3. A subject is a browse category. Do not promote the subject record itself as a topic or course.
4. A topic can be related to a course, but the same item must not be listed as both products. A course uses ordered lessons; a topic has no required order.
5. Do not publish an outline, external link, or coming-soon placeholder as a readable topic note. Show it as **In development** until original teaching content is authored.
6. Search and navigation preserve the hierarchy: subject results open `/topics/{subject}/`; topic results open `/topics/{subject}/{topic}/`; courses open `/paths/` and their lessons open `/learn/`.
7. References support a note. They are not presented as required next steps that send learners away from OpenLearning.

`src/data/catalog.ts` is the catalog boundary for domain, topic, and guided-course products. It verifies topic completeness, unique topic IDs, distinct product titles, and required course structure. Keep route generation, search, header navigation, dashboard links, and sitemap entries derived from these same data collections.

## Catalog checklist

Before adding an item, confirm its subject, learner promise, product type, canonical route, and source record. A topic needs one self-contained explanation and practice. A course needs an intentional lesson sequence, outcomes, prerequisites, duration, and an application. Add a cross-link only when it helps a learner choose a useful next step.

See [course reading experience plan](../plans/course-reading-experience.md) for the shared reading and practice experience. The reading pattern is shared; the topic and course navigation models are not.
