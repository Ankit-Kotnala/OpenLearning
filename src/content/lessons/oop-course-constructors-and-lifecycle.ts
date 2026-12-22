import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-constructors-and-lifecycle",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Construct Valid Objects",
  "duration": "15–25 min",
  "summary": "Establish valid state and manage an object’s lifecycle.",
  "objectives": [
    "Establish valid state and manage an object’s lifecycle.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Choose required information",
      "body": "A copy cannot be useful without a non-blank identifier and title. Supply its due-date policy when it is constructed so the behavior is explicit."
    },
    {
      "heading": "Fail early",
      "body": "If construction receives a blank ID, it raises an error before a usable copy is returned. This makes the initial invariant easier to reason about."
    },
    {
      "heading": "Resource boundary",
      "body": "Objects that own files or network connections need an explicit cleanup strategy. The in-memory project owns no such resource and does not claim persistence."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Validate at construction",
        "source": "class Copy:\n    def __init__(self, copy_id):\n        if not isinstance(copy_id, str) or not copy_id.strip():\n            raise ValueError(\"copy ID required\")\n        self.copy_id = copy_id.strip()\n\nprint(Copy(\" C-1 \").copy_id)\ntry:\n    Copy(\"  \")\nexcept ValueError as error:\n    print(error)",
        "output": "C-1\ncopy ID required"
      }
    }
  ],
  "check": {
    "question": "Why validate required constructor inputs?",
    "options": [
      "To prevent all future errors",
      "To make every field globally mutable",
      "To avoid returning an object that starts in an invalid state",
      "To eliminate the need to test behavior"
    ],
    "answer": 2,
    "feedback": "Construction should establish the initial invariant."
  },
  "exercise": {
    "prompt": "What happens if a required title is blank?",
    "hints": [
      "Is the copy useful without it?",
      "Consider when to report the problem."
    ],
    "solution": "Construction rejects the input rather than creating a partially valid copy."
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
