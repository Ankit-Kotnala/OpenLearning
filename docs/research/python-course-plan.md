# Python course plan

Research baseline: 9 December 2026. Python 3.15 is the current stable release; examples should remain compatible with Python 3.10+ unless a newer feature is explicitly identified. Check version-specific features against [What's New in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html) and [Python's version status](https://devguide.python.org/versions/).

## Learner outcomes

A learner can install Python, work from a terminal, reason about values and control flow, build and test functions, work with files and structured data, and package a documented command-line project. Beyond the core, learners should understand iteration, types, concurrency, security, and version compatibility well enough to choose authoritative references.

## Course sequence

1. **Getting started:** interpreter and terminal; names, types and assignment; input and text; decisions and boundaries.
2. **Functions and collections:** loops; functions and scope; lists, tuples and dictionaries; sets and comprehensions.
3. **Reliable programs:** tracebacks and exceptions; files and context managers; modules and isolated environments; testing and debugging.
4. **Applied Python:** classes and data models; CSV and JSON; command-line interfaces; a data-summary project with tests and documentation.
5. **Further practice:** annotations and runtime validation; iterators and generators; packaging and documentation.
6. **Advanced foundations:** lazy execution and resource lifetime. The existing generator chapters overlap; preserve their URLs and distinguish an introduction from deeper reasoning.
7. **Future extensions:** networking and HTTP; SQL and transactions; concurrency and async; logging and profiling; security and accessibility; deployment and maintenance. These are planned extensions, not finished lessons.

Each chapter needs original explanations, executable examples, expected results, an exercise with a worked solution, boundary cases, and direct primary references. Question sets should cover output tracing, conceptual distinctions, errors, and practical decisions with explanations. Preserve existing identifiers so saved progress and links keep working.

## Sources and editorial rules

- [Python tutorial](https://docs.python.org/3.15/tutorial/), [language reference](https://docs.python.org/3.15/reference/), and [standard library](https://docs.python.org/3.15/library/) for language and APIs.
- [Python Packaging User Guide](https://packaging.python.org/en/latest/) for environments, installation, dependency management and packaging.
- [Security considerations](https://docs.python.org/3.15/library/security_warnings.html) for security-sensitive examples.
- Write original explanations; link to upstream material instead of copying it. Mark version assumptions and avoid presenting a draft as independently reviewed.

## Delivery and review

The site renders `content-library/curriculum.json`, `lesson-drafts.json` and the question registry at build time. Add chapters under their existing IDs, validate the library and examples, review the platform display, then deploy through the normal release process. Refresh sources and version notes when Python releases change. Track unfinished chapters explicitly; a complete course requires all planned chapters, exercises, questions and editorial review.
