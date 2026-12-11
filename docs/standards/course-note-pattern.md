# OpenLearning learning note pattern

**Status:** Platform authoring standard. Apply the same reading and practice pattern to standalone topic notes and guided course lessons. Their content promise and navigation stay different: a topic stands alone, while a course lesson belongs to an ordered path. Existing drafts and planned topics can still be incomplete; a shared layout or note label does not make content complete or reviewed.

## Purpose

A learning note should work as both a first explanation and useful revision material. A reader should be able to understand the idea, see it in use, practise it, and return later to find the important points quickly. Topics and course lessons use the same recognizable teaching pattern, while examples, depth, and optional sections fit the subject. A topic note never gains a chapter tree or a required sequence merely because it has article sections.

## Pattern: orient → explain → demonstrate → practise → revise

| Stage | What the learner sees | Author's responsibility |
| --- | --- | --- |
| Orient | Title, short purpose, prerequisites where needed, and 2–3 specific outcomes | Say what the reader will be able to do and why the idea matters. |
| Explain | Small sections with a key idea, plain explanation, and relevant bullet points or numbered steps | Define terms in context; organize each section around one idea. |
| Demonstrate | A worked example, inputs and expected result, plus a short trace or explanation | Verify the example and show the reasoning, assumptions, and boundary behavior. |
| Practise | A quick check and a task with optional hints and a worked solution | Test the intended concept; explain the answer and common incorrect reasoning. |
| Revise | A concise recap, optional interview insight, relevant references, and a useful route onward | Give useful takeaways and source links; distinguish recall from mastery. Topic notes link to related concepts without ordering them; course lessons may offer previous/next lesson navigation. |

These stages are an organizing pattern, not five identical boxes on every page. A longer lesson can repeat explain → demonstrate → practise for each concept. Do not include empty or invented sections to satisfy a template.

## Required lesson content

1. **Title and purpose:** a specific title and one or two sentences explaining the idea and where it is useful.
2. **Prerequisites and outcomes:** list only real prerequisites and outcomes observable through an example or task. Link to earlier material when helpful.
3. **Explanation:** introduce each idea in a logical order. Use short prose, bullets for related points, and numbered lists for steps or execution order. Define important terms at first use; link a curated contextual definition for later reminders when appropriate.
4. **Worked example:** provide a subject-appropriate example and explain its result. For code, include exact source, inputs or files, expected output when deterministic, language/version assumptions, and an explanation of important steps. For non-code topics, use a diagram, worked calculation, or scenario with an equivalent explanation.
5. **Practice and solution:** include at least one task, a possible solution, and reasoning. Add hints and an in-lesson check when useful. A solution should cover stated inputs and meaningful edge cases.
6. **Recap and references:** write a few accurate takeaways and link to relevant primary sources. Make review status and version assumptions honest.

## Optional blocks

- **Remember:** a concise rule or definition worth recalling later.
- **Tip:** an actionable technique and when it helps.
- **Common mistake:** an incorrect assumption, why it fails, and how to correct it.
- **Version or environment note:** what changes across supported versions, platforms, or dependencies.
- **Interview insight:** a clearly labelled question, the concept it assesses, a model explanation, and a useful follow-up. Do not assert an employer, interview frequency, or guaranteed outcome without evidence.
- **Comparison:** a table when the same attributes need to be compared. Include labelled headers and make narrow-screen reading possible.
- **Diagram:** a small visual only when it makes a relationship clearer; include a complete text equivalent.
- **Further reading:** direct links for deeper study, with attribution and licensing respected.

Choose blocks for their teaching value. Avoid excessive highlighting, repeated definitions, unsupported claims, and advice that presents one solution as universal.

## Illustration: Python names and values

### What you will learn

- Explain how assignment binds a name to a value.
- Trace reassignment and recognize two names referring to one mutable list.

### The key idea

A **variable** is a name that refers to an object. Assignment evaluates the expression on the right, then binds the name on the left to its result.

```python
count = 4
count = count + 2
print(count)
```

**Expected output:** `6`

1. Bind `count` to the integer `4`.
2. Read the current value, add `2`, and bind `count` to the resulting integer.
3. Print the value now referenced by `count`.

**Common mistake:** `second = first` does not copy a list. If both names refer to the same list, changing that list through one name is visible through the other.

**Quick check:** After `first = [1]`, `second = first`, and `second.append(2)`, what is `first`? **Answer:** `[1, 2]`, because both names refer to the same list.

**Try it:** Create two names for a list, append through one, then make a shallow copy and append to the copy. Explain which lists change. **Solution:** `second = first` aliases the same list; `copy = first.copy()` makes a separate outer list, so appending to `copy` does not append to `first`. Nested mutable elements can still be shared.

**Interview insight:** “What is the difference between mutation and reassignment?” Assess whether the learner can trace which object a name refers to; follow up with two names for the same list.

**Recap:** Assignment binds names; mutating a shared object can affect all names referring to it; a shallow copy creates a new outer collection.

**Reference:** [Python tutorial: data structures](https://docs.python.org/3/tutorial/datastructures.html).

## Presentation rules

- Present a calm, readable article using the platform's existing visual language. Keep essential teaching in text, not only in a callout or diagram.
- Use semantic headings, unordered and ordered lists, code, and tables. Use inline code for identifiers and short expressions; use emphasis sparingly and consistently.
- Provide a copy control and accessible status for copyable code. Display expected output separately from source and identify when input or version affects it.
- Contextual definitions must work by keyboard, touch, and pointer, remain within the viewport, and never alter code or URLs. Essential definitions remain readable without JavaScript.
- On mobile, keep a single reading column and accessible navigation; allow long code to scroll within its own block. Respect zoom, contrast, reduced motion, and focus mode.
- On wide screens, keep the reading column comfortable and use available space for a guide with real section and practice links. Topic notes offer related concepts without a numbered rail; course lessons may provide collapsible course navigation. Keep navigation usable at narrow widths and in focus mode.
- Put optional tips, common mistakes, and interview insights in compact, clearly named labels. Present adjacent labels side by side when space permits; reveal their contents on pointer, keyboard, and touch interaction. Essential explanations must also appear in the lesson itself. Provide a no-JavaScript text fallback.
- Keep hints and an example solution together with the relevant exercise. Use an editor only where the exercise supports it. A successful program run is not proof of a correct solution: celebrate only checks that actually passed, describe precisely what was checked, and respect reduced motion.
- Keep learning and practice on the platform. Put source attribution in a clearly identified reference area, without presenting an external link as the learner's next required lesson. Avoid contribution prompts within the teaching flow.

## Author and reviewer checklist

- Can a beginner explain the outcome and identify the prerequisite?
- Are the steps, terms, examples, expected results, exercise, and recap correct and consistent with the cited primary sources?
- Is the example executable with the documented interpreter, inputs, and dependencies? Are empty, invalid, and boundary cases addressed where relevant?
- Does the interview insight test reasoning without inventing company attribution or suggesting guaranteed results?
- Are lists and tables genuinely useful? Are diagrams understandable through their text equivalents?
- Can a learner use the lesson with a keyboard, touch, zoom, a screen reader, and without JavaScript for essential content?
- Is the content original or appropriately attributed, and is its review status accurate?

## Applying the pattern across courses

1. Use the shared note blocks in standalone topic notes and guided lessons. Keep routes and authored teaching content intact; topic reading progress must not be counted as course completion.
2. Add topic-specific explanations, worked examples, practice, and recaps in reviewable batches. A tooltip is a supplement, not a replacement for teaching.
3. For each subject, check details against current primary documentation. State language or service assumptions, and include cost, prerequisites, and cleanup for cloud labs where relevant.
4. Verify examples and solutions, review keyboard and touch behavior on desktop and mobile, and keep planned concepts clearly distinguishable from authored topic notes. Never mark an outline as a finished note merely to satisfy the pattern.
5. Keep implementation and content migrations in separate commits for review and rollback. Track gaps honestly until the actual lesson content and its review are complete.

See [course reading experience plan](../plans/course-reading-experience.md) for the rollout and acceptance checks. Keep implementation and content migrations in separate commits for review and rollback.
