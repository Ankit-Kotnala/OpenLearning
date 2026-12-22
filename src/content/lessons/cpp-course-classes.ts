import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-classes",
  "pathSlug": "cpp-programming-foundations",
  "title": "Keep Class State Valid",
  "duration": "20–30 min",
  "summary": "Write operations that preserve an object’s invariant.",
  "objectives": [
    "Write operations that preserve an object’s invariant.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Define the invariant",
      "body": [
        "An invariant is a condition that must hold for a valid object. For a bounded counter, the value might need to stay between zero and a fixed maximum. Write that rule before adding operations."
      ]
    },
    {
      "heading": "Control transitions",
      "body": [
        "Private state and public methods give the class a place to validate changes. A rejected operation should report failure and leave the object valid. Access control helps, but the implementation must still enforce its own rules."
      ]
    },
    {
      "heading": "Test the boundary",
      "body": [
        "Test construction, ordinary updates, the maximum value, and a repeated rejected update. Assert public behavior rather than relying on unrelated private implementation details."
      ]
    }
  ],
  "check": {
    "question": "What should a failed increment at the maximum do?",
    "options": [
      "Report failure and preserve the valid value",
      "Silently exceed the maximum",
      "Destroy the counter automatically"
    ],
    "answer": 0,
    "feedback": "A rejected operation should preserve the class invariant."
  },
  "exercise": {
    "prompt": "A counter has a maximum of 2 and is already 2. What happens when increment is rejected?",
    "hints": [
      "The operation must not violate the invariant.",
      "How does the caller know it failed?"
    ],
    "solution": "It reports failure and remains at 2."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-class"
    }
  ]
};

export default lesson;
