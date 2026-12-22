import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-encapsulation-and-invariants",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Protect an Object’s Rules",
  "duration": "15–25 min",
  "summary": "Keep object state valid through meaningful operations.",
  "objectives": [
    "Keep object state valid through meaningful operations.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Name an invariant",
      "body": "A copy must have at most one active loan. The rule should hold after creation and after every public operation, including rejected operations."
    },
    {
      "heading": "Offer behavior",
      "body": "A borrow method can check availability, validate the member and date, and update the loan only after all checks succeed. An unrestricted setter would make each caller responsible for preserving the rule."
    },
    {
      "heading": "Try the project",
      "body": "Call borrow twice on the same copy. The second call reports an error and the original loan remains active. Python’s leading underscore communicates a convention; it is not enforced access control."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Protect a seat limit",
        "source": "class Seats:\n    def __init__(self, capacity):\n        if capacity < 0:\n            raise ValueError(\"capacity must not be negative\")\n        self._capacity = capacity\n        self._reserved = 0\n\n    def reserve(self):\n        if self._reserved >= self._capacity:\n            raise ValueError(\"full\")\n        self._reserved += 1\n\n    def count(self):\n        return self._reserved\n\nseats = Seats(1)\nseats.reserve()\ntry:\n    seats.reserve()\nexcept ValueError as error:\n    print(error)\nprint(seats.count())",
        "output": "full\n1"
      }
    }
  ],
  "check": {
    "question": "What should happen when borrowing an already borrowed copy fails?",
    "options": [
      "The copy silently changes borrower",
      "The original active loan remains unchanged",
      "The history is erased",
      "The copy becomes available"
    ],
    "answer": 1,
    "feedback": "A rejected operation should leave the invariant intact."
  },
  "exercise": {
    "prompt": "Why is a private field alone insufficient for encapsulation?",
    "hints": [
      "Consider an unrestricted setter.",
      "Who preserves the rule?"
    ],
    "solution": "A public operation can still allow invalid state; the public behavior must preserve the invariant."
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
