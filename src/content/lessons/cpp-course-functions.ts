import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-functions",
  "pathSlug": "cpp-programming-foundations",
  "title": "Design a Small Function",
  "duration": "20–30 min",
  "summary": "Define inputs, outputs, and a clear function contract.",
  "objectives": [
    "Define inputs, outputs, and a clear function contract.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Give a task a name",
      "body": [
        "A function groups an operation and communicates its expected inputs and result. Prefer a small responsibility, such as deciding whether an ASCII byte is a letter or digit. Document assumptions and what happens on invalid input."
      ]
    },
    {
      "heading": "Choose a boundary",
      "body": [
        "A value parameter provides a separate parameter object; a reference borrows an existing object. A const reference gives read-only access through that reference but does not extend the target’s lifetime. Return an owned value when the caller needs a newly created result."
      ]
    },
    {
      "heading": "Project connection",
      "body": [
        "Separate token recognition and adding a completed word from opening a file and reporting errors. This makes the rules easier to test. Avoid returning a reference to a local object that is destroyed when the function ends."
      ]
    }
  ],
  "check": {
    "question": "Why return a newly created string by value?",
    "options": [
      "The caller receives an owned result with a clear lifetime",
      "A reference to a local is always safe",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "feedback": "Returning a value avoids a dangling reference to a local string."
  },
  "exercise": {
    "prompt": "A function creates a local vector and returns a reference to it. What is the problem?",
    "hints": [
      "When does the local vector’s lifetime end?",
      "Does const extend that lifetime?"
    ],
    "solution": "The reference dangles after the function returns. Return the newly created vector by value."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/language/functions.html"
    }
  ]
};

export default lesson;
