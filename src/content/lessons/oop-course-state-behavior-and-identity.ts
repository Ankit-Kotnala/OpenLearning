import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-state-behavior-and-identity",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Objects, State and Identity",
  "duration": "15–25 min",
  "summary": "Describe an object by its state, behavior, and identity.",
  "objectives": [
    "Describe an object by its state, behavior, and identity.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Model one copy",
      "body": "Give each physical copy a stable ID and a title. The ID distinguishes two copies of the same title; availability can change while the copy keeps its identity."
    },
    {
      "heading": "Trace a request",
      "body": "A caller asks the copy to borrow for a member. The copy checks that it is available, constructs a loan, and changes its active-loan state. If the check fails, the state stays unchanged."
    },
    {
      "heading": "Try the project",
      "body": "In the lending example, inspect BookCopy and Loan. The copy owns the transition; Loan is an immutable record of a particular transaction."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Two independent copies",
        "source": "class Copy:\n    def __init__(self, copy_id, title):\n        self.copy_id = copy_id\n        self.title = title\n        self.borrowed = False\n\nfirst = Copy(\"C-1\", \"A book\")\nsecond = Copy(\"C-2\", \"A book\")\nfirst.borrowed = True\nprint(first.copy_id, first.borrowed)\nprint(second.copy_id, second.borrowed)",
        "output": "C-1 True\nC-2 False"
      }
    }
  ],
  "check": {
    "question": "Why can two library copies with the same title be different entities?",
    "options": [
      "Each copy has its own identity and borrowing state",
      "Their titles must be different",
      "An object can never change state",
      "A class can create only one instance"
    ],
    "answer": 0,
    "feedback": "Identity distinguishes a copy even when some values match."
  },
  "exercise": {
    "prompt": "What belongs to a copy rather than the whole book title?",
    "hints": [
      "Think of two physical copies.",
      "One can be on loan while the other is available."
    ],
    "solution": "An individual copy ID and its current loan belong to that copy."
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
