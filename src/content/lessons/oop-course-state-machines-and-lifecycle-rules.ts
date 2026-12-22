import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-state-machines-and-lifecycle-rules",
  "pathSlug": "object-oriented-design-foundations",
  "title": "State Machines and Lifecycle Rules",
  "duration": "15–25 min",
  "summary": "Make allowed and rejected transitions explicit.",
  "objectives": [
    "Make allowed and rejected transitions explicit.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Draw a two-state model",
      "body": "Available → borrow → borrowed; borrowed → return → available. In this project, attempting either action from the wrong state is an error."
    },
    {
      "heading": "Add guards",
      "body": "A return date before checkout is invalid. The copy checks that condition before moving the loan into history."
    },
    {
      "heading": "Test every edge",
      "body": "Write tests for both allowed transitions and both repeated operations. If the system becomes concurrent, a check and update need an appropriate atomic boundary."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Reject an invalid transition",
        "source": "class Copy:\n    def __init__(self):\n        self._borrowed = False\n\n    def borrow(self):\n        if self._borrowed:\n            raise ValueError(\"already borrowed\")\n        self._borrowed = True\n\n    def is_borrowed(self):\n        return self._borrowed\n\ncopy = Copy()\ncopy.borrow()\ntry:\n    copy.borrow()\nexcept ValueError as error:\n    print(error)\nprint(copy.is_borrowed())",
        "output": "already borrowed\nTrue"
      }
    }
  ],
  "check": {
    "question": "What should an invalid state transition do?",
    "options": [
      "Report the defined error and preserve the valid prior state",
      "Silently choose an unrelated state",
      "Erase all history",
      "Always create a second active loan"
    ],
    "answer": 0,
    "feedback": "A rejected transition should preserve the invariant."
  },
  "exercise": {
    "prompt": "Why test both valid and invalid transitions?",
    "hints": [
      "Which operations can be repeated?",
      "What state follows a failure?"
    ],
    "solution": "The state machine includes rejected actions as well as successful ones; both affect caller expectations."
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
