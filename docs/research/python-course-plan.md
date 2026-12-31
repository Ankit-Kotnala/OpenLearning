# Python programming foundations

The guided course has 43 lessons. Their estimates add up to 26 hours and 25 minutes, including the JSON capstone. Allow extra time for independent practice and the separate CSV project. The examples use Python 3.10 syntax or earlier unless marked. Use a [maintained interpreter](https://devguide.python.org/versions/) for a new installation. The exception group examples and the packaging exercise require Python 3.11 or newer.

## Curriculum audit

The former path had 38 lessons. Thirty-five came directly from short standalone notes. Their course exercises had the same two generic hints and a written response field. Setup repeated the first program, the modules and CLI lessons demonstrated essentially the same script, and both generator chapters taught exhaustion. Several exercises used collections before introducing them. Some checks depended on matching words in a practice question.

The revised sequence preserves those lesson identifiers and includes five previously unlisted lessons on lists, dictionaries, ordinary classes, CSV and JSON. Learners build a reading report across the course. The table identifies the point at which each skill can be demonstrated.

| Lessons | Learning sequence | Evidence of understanding |
| --- | --- | --- |
| 1–5 | Expressions, local setup, names, arithmetic, text and decisions | Diagnose a launch problem, distinguish text from a number and test a score classifier at its boundaries. |
| 6–13 | Lists, loops, dictionaries, functions, errors, grouping, comprehensions and matching | Group repeated visits without mutating the source. Preserve zero while rejecting malformed fields. |
| 14–18 | Imports, environments, callables, closures, decorators, recursion, sorting and searching | Split a script into modules, trace a wrapper, compare recursive and iterative solutions and specify a tie rule. |
| 19–24 | Classes, dataclasses, protocols, iterators, generators and related failures | Keep instance state independent, consume a source once and explain what happens on error or early exit. |
| 25–30 | File lifetime, context managers, bytes, regular expressions, CSV and JSON | Preserve an existing report on failure and verify that a conversion retains data, types and order. |
| 31–36 | CLI design, debugging, tests, fixtures, annotations, generic types, time and numbers | Reproduce and fix a zero-reading bug, test a command as a subprocess and check time and rounding assumptions. |
| 37–42 | SQLite, offline HTTP, concurrency, measurement, compatibility and packaging | Demonstrate rollback and cancellation, reject a bad response, measure equivalent results and install a local wheel. |
| 43 | JSON ledger capstone | Validate all input, compute deterministic totals, test late failures, add a minimum duration filter and document the result. |

The separate reading-log project changes the contract. The JSON ledger rejects a malformed file as a whole. The weekly CSV tool warns about individual invalid rows and reports valid days. Ask learners to explain which functions and tests can carry over.

## Authoring and verification

- The ordered slugs live in `src/data/learning.ts`. Eight direct lessons live in `src/content/lessons/`. The other 35 have a `course` field in `content-library/lesson-drafts.json`. Their top-level sections and short exercises remain the standalone notes.
- A string in `course.sections` includes the topic section with that heading. An object adds a section only to the guided lesson. Update both references together when renaming shared headings. A course can override the title, summary, recap or sources. Supply the prerequisite, objectives, estimate, knowledge check, two hints, solution, output and explanation directly.
- Use `format: "code"` for a self-contained exercise in the browser editor. Use `format: "local"` for shell commands, multi-file work, processes, SQLite and examples needing a fresh event loop. The browser resets files between runs. A successful run alone does not determine correctness.
- Use original examples and cite the relevant [Python documentation](https://docs.python.org/3/), [Python Packaging User Guide](https://packaging.python.org/en/latest/) or tool documentation. Keep version-specific features clearly labelled. The course covers general programming and the standard library. Specialist frameworks, numerical computing and native extensions are beyond its scope.
- Run `python3 scripts/check-python-course-examples.py` to exercise the registry, fixtures, failure paths and capstone. Run `npm test` for direct lesson examples and solutions, the CSV project and the generated learning routes. Run `npm run check` and `npm run build` for type diagnostics and registry validation. The Python workflow targets 3.10 and 3.15.
- For manual review, run the package instructions from a fresh directory, try the installed command outside the source tree, and exercise the editor, hints, solution, and keyboard navigation at narrow and wide viewport sizes. These checks do not constitute independent editorial or accessibility review.
