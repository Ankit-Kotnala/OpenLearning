# Topics and courses

This standard defines two separate learning products. A product must have one primary home in the catalog: **Topics** or **Courses**.

## Topics: subject libraries

A topic is a body of material about a subject. It is designed for lookup, reference, revision, or curiosity-led reading. Learners can enter at any chapter, move between ideas in any order, and use practice questions or references when useful. A topic library may grow chapter by chapter and does not promise a complete start-to-finish outcome.

Examples include Python language concepts, Java, AWS, SQL, operating systems, and system design.

The subject-library catalog is sourced from `content-library/curriculum.json` through `topicProducts` in `src/data/catalog.ts`. Each record describes one subject area, its modules and chapters, objectives, practice prompts, and references. The canonical routes are `/topics/{subject}/` and `/topics/{subject}/{chapter}/`.

Use topic language in the interface: **subject library**, **chapter**, **explore**, **read**, **review**, and **practise this topic**. Avoid describing a topic as a course or implying that its chapters form a required sequence.

## Courses: guided programs

A course is an intentional learning journey. It has a clear learner, prerequisite level, ordered lessons, outcomes, an estimated commitment, and an application or meaningful checkpoint. Learners should understand why one lesson follows another and what they will be able to do at the end.

Examples include **Build your first web app**, **Python and data foundations**, and **AI foundations & applications**.

The guided-course catalog is sourced from `paths` in `src/data/learning.ts` through `courseProducts` in `src/data/catalog.ts`. Each record owns its ordered `lessonSlugs`, outcomes, prerequisites, and applied project. The canonical routes are `/paths/{course}/` and `/learn/{lesson}/`.

Use course language in the interface: **guided course**, **lesson**, **start**, **continue**, **course outcomes**, and **course project**. Make the sequence and completion state visible. A course preview must say what is ready and what is still in development.

## Placement rules

1. If a learner can start anywhere and browse for the concept they need, publish it as a **Topic**.
2. If the author defines a meaningful sequence toward stated outcomes, with a planned commitment and an application or checkpoint, publish it as a **Course**.
3. Do not list the same record in both catalogs. A course may link to a related topic library as an optional reference; that link does not make the library part of the course catalog.
4. Similar subject names are acceptable only when the product names and descriptions make their roles clear. For example, a Python topic library is a reference across Python concepts; a Python course is a guided route through selected concepts toward a stated outcome.
5. A subject with only an idea, external link, or coming-soon placeholder is not a published topic product. Keep it as a suggestion or roadmap item until it has an owned learning page.
6. Search and navigation must preserve the same separation: topic results point to `/topics/` and name their parent subject; guided courses point to `/paths/` and their lessons point to `/learn/`.

`src/data/catalog.ts` is the single catalog boundary used by navigation, catalog pages, search, and the sitemap. It checks that the catalogs have distinct normalized titles, that each topic has chapters, and that each course has an ordered lesson list, outcomes, prerequisites, duration, and project. Invalid catalog entries fail during build.

## Catalog checklist

Before adding an item, confirm its learner promise, canonical product type, route, and owner data source. Topic entries need a subject scope and browseable chapter structure. Course entries need a sequence, outcomes, prerequisites, duration, and application. Update the matching catalog only; add a cross-link to the other product when it improves the learner's next step.

The JSON curriculum schema still uses historical `course` and `courseId` field names for subject-library data. Those are implementation identifiers, not product labels. New interface copy and documentation should use **topic** and **subject library** for these records. `discoverySuggestions` in `src/data/learning.ts` is a separate idea/roadmap list; do not publish its entries as catalog products until they have a real topic library or guided course behind them.
