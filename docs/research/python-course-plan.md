# Python course plan

Research baseline: 9 December 2026. Examples target Python 3.10+ unless a newer feature is explicitly identified. Consult [Python's version status](https://devguide.python.org/versions/) for currently supported releases and [What's New in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html) for release-specific changes.

## Learner outcomes

A learner can install Python, work from a terminal, reason about values and control flow, build and test functions, work with files and structured data, and package a documented command-line project. Beyond the core, learners should understand iteration, types, concurrency, security, and version compatibility well enough to choose authoritative references.

## Course sequence

1. **Getting started:** interpreter and terminal; names, types and assignment; input and text; decisions and boundaries.
2. **Functions and collections:** loops; functions and scope; lists, tuples and dictionaries; sets and comprehensions.
3. **Reliable programs:** tracebacks and exceptions; files and context managers; modules and isolated environments; testing and debugging.
4. **Applied Python:** classes and data models; CSV and JSON; command-line interfaces; a data-summary project with tests and documentation.
5. **Further practice:** annotations and runtime validation; iterators and generators; packaging and documentation.
6. **Advanced foundations:** lazy execution and resource lifetime. The existing generator chapters overlap; preserve their URLs and distinguish an introduction from deeper reasoning.
7. **Core language and practical extensions:** calling conventions and decorators; pattern matching; object protocols; Unicode and regular expressions; SQLite transactions; HTTP and security; concurrency; version compatibility; dates, numbers, randomness, logging and profiling; sorting and collections; exception chaining; context managers; type protocols; and testing with mocks.

This course covers the main foundations and introduces practical extensions. It does not exhaust the Python language, the standard library, every third-party package, or specialist fields such as numerical computing, frameworks, native extensions, advanced typing, descriptors, deployment, and accessibility engineering. The linked primary references provide the next level of detail.

Each chapter needs original explanations, executable examples, expected results, an exercise with a worked solution, boundary cases, and direct primary references. Question sets should cover output tracing, conceptual distinctions, errors, and practical decisions with explanations. Preserve existing identifiers so saved progress and links keep working.

## Sources and editorial rules

- [Python tutorial](https://docs.python.org/3.15/tutorial/), [language reference](https://docs.python.org/3.15/reference/), and [standard library](https://docs.python.org/3.15/library/) for language and APIs.
- [Python Packaging User Guide](https://packaging.python.org/en/latest/) for environments, installation, dependency management and packaging.
- [Security considerations](https://docs.python.org/3.15/library/security_warnings.html) for security-sensitive examples.
- Write original explanations; link to upstream material instead of copying it. Mark version assumptions and avoid presenting a draft as independently reviewed.

## Delivery and review

The site renders `content-library/curriculum.json`, `lesson-drafts.json` and the question registry at build time. All 35 chapter IDs have expanded reading, worked examples and exercises. The file handling, structured data, command-line and type-hint chapters have separate topic-focused explanations; other chapters adapt the original Python study guide. Run `python3 scripts/check-python-course-examples.py` to execute the examples and capstone, including invalid-input cases. The matching example requires Python 3.10 and is skipped on older interpreters. A GitHub Actions matrix is configured to run examples on Python 3.10 and 3.15; its results must be checked after the changes are pushed. The content remains a community draft and has not had independent technical or accessibility review. Refresh sources and version notes when Python releases change.
