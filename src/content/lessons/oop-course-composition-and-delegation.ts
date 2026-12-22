import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-composition-and-delegation",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Composition and Delegation",
  "duration": "15–25 min",
  "summary": "Combine focused objects to share responsibility.",
  "objectives": [
    "Combine focused objects to share responsibility.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Delegate a decision",
      "body": "A BookCopy delegates due-date calculation to a policy object. The copy still owns the borrowing transition and checks the policy result before committing a loan."
    },
    {
      "heading": "Compare with inheritance",
      "body": "Creating a subclass for every loan period can couple the copy hierarchy to policy variations. A collaborator can be swapped at construction when that variation is useful."
    },
    {
      "heading": "Keep the boundary small",
      "body": "Composition adds objects and indirection, so use it for a meaningful difference. The policy contract should be short enough for callers and tests to understand."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Delegate a focused decision",
        "source": "from datetime import date, timedelta\n\nclass FixedDays:\n    def __init__(self, days):\n        self.days = days\n\n    def due_date(self, checkout):\n        return checkout + timedelta(days=self.days)\n\nclass Copy:\n    def __init__(self, policy):\n        self.policy = policy\n\n    def due_date(self, checkout):\n        return self.policy.due_date(checkout)\n\ncopy = Copy(FixedDays(14))\nprint(copy.due_date(date(2026, 1, 1)))",
        "output": "2026-01-15"
      }
    }
  ],
  "check": {
    "question": "What does the copy delegate to its loan policy?",
    "options": [
      "The copy’s unique identity",
      "The calculation of a due date",
      "Every authorization decision in the application",
      "The storage of all library records"
    ],
    "answer": 1,
    "feedback": "The policy decides the due date while the copy controls its own transition."
  },
  "exercise": {
    "prompt": "Why might a policy collaborator be easier to vary than a subclass?",
    "hints": [
      "Which part changes?",
      "Does the whole copy need to change?"
    ],
    "solution": "Different policies can be supplied without defining a new copy subtype for each period."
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
