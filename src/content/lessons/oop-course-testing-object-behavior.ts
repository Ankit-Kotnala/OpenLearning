import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-testing-object-behavior",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Test Object Behavior",
  "duration": "15–25 min",
  "summary": "Verify public outcomes, state transitions, and boundaries.",
  "objectives": [
    "Verify public outcomes, state transitions, and boundaries.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Test a journey",
      "body": "Start with an available copy, borrow it, reject a second borrow, return it, and verify that it is available again. Assert the public result and state after each step."
    },
    {
      "heading": "Test the failure path",
      "body": "An invalid return date should report an error and keep the original active loan intact. This checks atomicity at the object boundary."
    },
    {
      "heading": "Use a collaborator",
      "body": "Supply a policy that returns a known date, then separately test FixedDaysPolicy so the fake does not conceal a defect."
    }
  ],
  "check": {
    "question": "Which test best captures a failed second borrow?",
    "options": [
      "It checks only a private variable name",
      "It assumes any exception proves the state is correct",
      "It raises an error and preserves the original active loan",
      "It requires every helper method to be called in a fixed order"
    ],
    "answer": 2,
    "feedback": "The contract includes both the reported failure and preserved state."
  },
  "exercise": {
    "prompt": "Why test state after an exception?",
    "hints": [
      "Could an operation change state before it fails?",
      "What should callers be able to trust?"
    ],
    "solution": "The operation may have partially changed state before failing; the test checks the invariant is preserved."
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
