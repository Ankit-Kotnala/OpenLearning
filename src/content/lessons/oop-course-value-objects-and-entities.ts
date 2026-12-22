import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-value-objects-and-entities",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Values and Entities",
  "duration": "15–25 min",
  "summary": "Choose equality and mutability according to meaning.",
  "objectives": [
    "Choose equality and mutability according to meaning.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Compare meaning",
      "body": "Two copies titled the same can be distinct entities. Two due dates with the same year, month, and day can represent the same value."
    },
    {
      "heading": "Protect snapshots",
      "body": "The project models a loan as a frozen record containing strings and dates. Returning a copy creates a completed record instead of mutating a loan previously given to a caller."
    },
    {
      "heading": "Language detail",
      "body": "In Python, == asks for equality and is asks whether two references point to the same object. Define domain equality deliberately instead of choosing by syntax alone."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Compare a value",
        "source": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass LoanPeriod:\n    days: int\n\nfirst = LoanPeriod(14)\nsecond = LoanPeriod(14)\nprint(first == second)\nprint(first is second)",
        "output": "True\nFalse"
      }
    }
  ],
  "check": {
    "question": "Which is usually an entity in the lending example?",
    "options": [
      "A date considered only by its calendar value",
      "The integer 14 used for a loan period",
      "The text of a validation message",
      "An individual copy with a stable copy ID"
    ],
    "answer": 3,
    "feedback": "A copy keeps its identity across borrowing and return."
  },
  "exercise": {
    "prompt": "Why return an immutable completed loan record?",
    "hints": [
      "Can a caller alter the history?",
      "What happens to an earlier reference?"
    ],
    "solution": "It protects the recorded values and makes earlier snapshots easier to reason about."
  },
  "sources": [
    {
      "label": "Python: classes",
      "url": "https://docs.python.org/3/tutorial/classes.html"
    },
    {
      "label": "Dev.java: objects and classes",
      "url": "https://dev.java/learn/language/oop/classes/"
    }
  ]
};

export default lesson;
