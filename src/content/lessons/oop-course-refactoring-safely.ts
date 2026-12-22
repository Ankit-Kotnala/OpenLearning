import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-refactoring-safely",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Refactor Without Changing Behavior",
  "duration": "15–25 min",
  "summary": "Improve structure through small, tested changes.",
  "objectives": [
    "Improve structure through small, tested changes.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Set a baseline",
      "body": "Before moving due-date logic into a policy, test the existing successful loan and invalid second borrow. Those tests describe behavior the refactoring should preserve."
    },
    {
      "heading": "Make one change",
      "body": "Extract the due-date calculation, rerun the tests, and inspect the public result. Avoid mixing a new borrowing rule into the same change."
    },
    {
      "heading": "Handle a defect separately",
      "body": "If the old rule is wrong, add a regression test for the intended behavior and describe the change as a bug fix rather than a pure refactor."
    }
  ],
  "check": {
    "question": "What makes a change a refactoring?",
    "options": [
      "It always adds a new feature",
      "It removes all tests",
      "It changes the public error contract without notice",
      "It improves internal structure while preserving relevant observable behavior"
    ],
    "answer": 3,
    "feedback": "Refactoring preserves behavior within the intended boundary."
  },
  "exercise": {
    "prompt": "Why make a bug fix separate from restructuring?",
    "hints": [
      "Does the expected behavior change?",
      "How can a reviewer identify the cause?"
    ],
    "solution": "A separate behavioral change is easier to test, review, and distinguish from structure changes."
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
