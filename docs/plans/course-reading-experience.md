# Course reading experience plan

The reusable lesson structure and authoring standard are defined in the [course note pattern](../standards/course-note-pattern.md).

## Goal and scope

Make learning notes feel clear and useful: explain one idea, show how it works, let the learner try it, and make revision easy. Apply the shared note pattern to standalone Python topics (`/topics/python/{topic}/`) and guided course lessons (`/learn/{lesson}/`). Use reusable components while keeping each product promise clear: topics are independent notes; course lessons belong to an ordered route. Topic reading progress is separate from course completion.

## Reader experience

1. **A clear opening.** Show the topic or lesson title, a short plain-language summary, a realistic reading time, and concrete learning outcomes. Topic pages show their subject and independent reading context; course pages keep course navigation and progress visible. Avoid a large stack of introductory panels.
2. **A lesson that teaches in small steps.** Organize each lesson into sections with short paragraphs and meaningful headings. Introduce the idea, explain why it matters, demonstrate it, and discuss a common mistake or boundary. Add a short recap at the end, written by the content author.
3. **Useful emphasis.** Use bold text sparingly for genuinely important ideas and inline code for names and expressions. Keep contextual glossary terms visually distinct from links. Definitions should be concise, accurate in context, and accessible by mouse, touch, and keyboard. Authors should explicitly select terms where automatic matching could be ambiguous. Do not decorate every occurrence.
4. **Examples that can be understood.** Give code examples a purpose, a readable caption, a copy control, and a separate expected-output block when the output is deterministic. Explain important lines in prose immediately beside the example. Indicate interactive input, required files, errors, and Python-version assumptions where relevant. Show copy success or failure accessibly; preserve the code exactly.
5. **Practice within the lesson.** Place a small, relevant question after a concept where it adds value, followed by clear feedback. Finish with an exercise, optional hints, and a worked solution that explains the reasoning. Do not imply that a learner must pass a question to continue. Existing course-wide practice remains available.
6. **A useful close.** Provide a short authored recap and references to primary sources. A topic links to related concepts without numbering them; a course lesson may offer previous/next lesson actions. Keep saving and completion separate and accurately labelled. Do not generate generic recaps or questions from headings.

## Study notes built into each lesson

The page itself should work as a set of notes for learning and revision. Content authors decide which format makes an idea easiest to understand; a list or box is not required in every section.

- **Bulleted lists:** use real unordered lists for properties, use cases, comparisons, and related ideas. Keep each bullet short enough to scan, with a brief explanation when a label alone is unclear.
- **Numbered steps:** use real ordered lists for procedures, execution order, and problem-solving methods. Show prerequisites and the expected result, and explain failure points when they matter.
- **Notes and tips:** support small, purposeful callouts such as **Remember**, **Common mistake**, **Tip**, and **Version note**. Use them for an important caveat or practical advice, not as decoration or a substitute for the main explanation.
- **Interview insight:** add an optional, reviewed section containing a realistic question, what it is assessing, a concise explanation, and a follow-up or edge case. Distinguish conceptual understanding from memorized answers. Do not claim that a company asked a question or that it appears frequently without evidence.
- **Revision summary:** close a lesson with a few authored takeaways, important distinctions, and a link back to the relevant explanation. Summaries should stand on their own while encouraging the learner to revisit examples.
- **Comparisons and visuals:** use a simple table for genuinely useful side-by-side distinctions, and a small labelled diagram when it clarifies a process or relationship. Supply text alternatives and ensure tables work on phones.

### Example: a Python variable

**Key idea:** A variable is a name that refers to a value or object.

1. Python evaluates the expression on the right of `=`.
2. It binds the name on the left to the resulting value.
3. A later assignment can make the name refer to a different value.

**Common mistake:** Assigning a list to another name does not create a copy; both names can refer to the same list.

**Interview insight:** “What happens when two names refer to the same list?” Assess whether the learner can explain aliasing and distinguish mutation from reassignment. Follow up by asking what a shallow copy changes.

The final lesson should include a runnable example, its expected output, and a source for this explanation. This example shows the intended tone and structure, not a template to repeat verbatim everywhere.

## Different perspectives on the same lesson

### Student: learn, practise, revisit

- **First pass:** start with a concrete question and a short explanation of why the idea is useful. Connect it to prerequisites and introduce unfamiliar terms in context.
- **During reading:** alternate explanation and example in manageable steps. Show inputs, outputs, and common mistakes close to the code. Use contextual definitions as reminders of earlier concepts.
- **Practice:** offer an approachable quick check, a hands-on task, optional hints, and a worked solution. Explain why an answer works and why plausible alternatives fail when appropriate.
- **Revision:** provide a concise summary and targeted links to related topics and practice. A course lesson may also point to its next step in the course. Make it possible to revisit an exercise or solution without losing reading progress.
- **Confidence:** distinguish completed reading from demonstrated mastery. Avoid score pressure, unsupported difficulty claims, and promises that a lesson alone guarantees interview success.

### Teacher and contributor: explain and maintain

- Provide an authoring guide with examples for paragraphs, emphasis, inline code, bullet lists, numbered steps, notes, interview insights, examples, checks, solutions, and references.
- Ask authors to state prerequisites, learning outcomes, examples, assumptions, misconceptions, and source links. Prefer one idea per section and use lists to clarify relationships, not to fragment every paragraph.
- Require the answer, explanation, and expected output to be independently checked. State Python version, operating-system assumptions, dependencies, and input fixtures when relevant.
- Keep source and review information close to the authored content. Mark draft and reviewed status honestly; external materials retain their own licenses. Make it easy to propose corrections through the existing contribution flow.

### Interviewer: reasoning and application

- Include optional conceptual, code-tracing, debugging, and small design prompts where they suit the topic. Offer a model answer, reasoning, and a useful follow-up or boundary case.
- Explain what an interviewer might assess: accurate mental models, tradeoffs, clarity, and ability to reason through unfamiliar examples. Describe alternative valid answers where applicable.
- Keep interview material secondary to learning. Label it clearly, avoid fabricated company attribution, and do not present a single wording or answer as universally required.

### Accessibility and different learning needs

- Provide semantic headings, lists, links, and controls; do not rely on color alone. Diagrams need equivalent text and comparisons need meaningful table headers.
- Make content usable without hover, with touch and keyboard, at narrow widths and increased zoom. Offer a readable static fallback for essential material when JavaScript is unavailable.
- Keep terminology consistent, explain abbreviations before using them, and give enough context for a reader arriving directly at a later lesson. Design for calm reading without requiring animations.

## Visual direction

- Use the existing OpenLearning colors, quiet surfaces, and typography. Aim for an article or notebook feel with whitespace and clear hierarchy, not decorative gradients or excessive cards.
- Keep the main reading measure comfortable on desktop; use a topic guide for article sections and related concepts, and a compact ordered outline only in course lessons. Make paragraphs, headings, code, and examples easy to distinguish without coloring whole blocks unnecessarily.
- On phones, use a single readable column, a compact contents control, comfortable touch targets, no horizontal page overflow, and horizontal scrolling only inside long code blocks. Definitions must stay inside the viewport.
- Keep focus mode and text-size controls working. Respect reduced motion, color contrast, keyboard navigation, screen readers, and browser zoom. Essential explanations and code must remain readable without JavaScript.

## Content model and implementation

- Introduce optional, typed content blocks for paragraphs with intentional emphasis or glossary references, bulleted and numbered lists, code with caption and optional output, notes and interview insights, accessible diagrams or tables, inline checks, worked exercises, and recaps. Keep existing paragraphs and lesson data valid during migration.
- Render standalone topics and guided lessons through shared presentation components where practical. Preserve semantic headings, lists, code, links, accessible labels, and stable section anchors. Avoid inserting untrusted HTML; render text safely.
- Replace broad automatic glossary matching with author-controlled annotations for reviewed material, while maintaining a compatible fallback during migration. Never annotate code, URLs, or unrelated subjects. Audit tooltip behavior near viewport edges and inside the scrollable workspace.
- Extend validation for optional blocks, answers, glossary references, and code/output metadata. Add meaningful tests for content rendering, malformed content, glossary interactions, copying, and progress/navigation regressions.
- Do not claim an exercise, output, or lesson is reviewed unless it has actually been checked. Validate runnable Python examples and expected output on supported Python versions using the existing course workflow.

## Rollout

1. **Pilot:** redesign one Python chapter and one guided lesson with the shared presentation components. Include a bullet list, numbered steps, an interview insight, glossary terms, a code example with output, a check, an exercise, and a recap. Review the actual desktop and mobile pages before expanding.
2. **Foundation:** add the content schema, validation, shared rendering, accessible glossary, and copy controls. Keep legacy lessons readable through the migration.
3. **Python migration:** edit and review the remaining Python lessons in small batches. Preserve meaning and attribution; fill missing explanations, exercises, and deterministic outputs only after checking them. Record version requirements and review status.
4. **Wider rollout:** apply the same presentation to another subject only after its content and terminology are reviewed. Avoid automatically assigning Python definitions to other courses.

Keep these as separate commits so each stage can be reviewed or rolled back independently. Deployment follows the repository's normal release process after review.

## Acceptance checks

- Pilot lessons render correctly on desktop and narrow phones, including long titles and code. Content remains usable at 200% zoom, with keyboard, screen reader, reduced motion, and JavaScript disabled where appropriate.
- A glossary definition opens and dismisses reliably by hover, focus, tap, and Escape; it does not cover content permanently, trap focus, or confuse ordinary links.
- Copy controls copy the displayed source, announce success or failure, and do not modify examples. Expected outputs match the tested code and stated inputs/version.
- Lists, notes, interview insights, comparisons, and recaps are authored for the specific lesson, readable with assistive technology, and useful without requiring separate handwritten notes. Interview examples make no unsupported company or frequency claims.
- Subject browsing, related-topic links, course sequence navigation, focus mode, saved progress, sign-in, practice, contributors, and existing deep links continue to work without treating topic reading as course completion.
- Schema validation, relevant tests, example checks, Astro diagnostics, and the production build pass. Record browser, device, Python-version, and review limitations honestly.
