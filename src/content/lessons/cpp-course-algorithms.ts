import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-algorithms",
  "pathSlug": "cpp-programming-foundations",
  "title": "Use Algorithms and Lambdas",
  "duration": "20–30 min",
  "summary": "Apply a standard algorithm with a clear predicate.",
  "objectives": [
    "Apply a standard algorithm with a clear predicate.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Name the operation",
      "body": [
        "Algorithms such as count_if, find, and sort describe common work over ranges. Read whether an algorithm modifies its input and what iterator and comparison requirements apply."
      ]
    },
    {
      "heading": "Create a predicate",
      "body": [
        "A lambda can express a small callable. For count_if, the predicate receives an element and returns whether it matches. Consider captures and their lifetimes if the lambda is stored or used later."
      ]
    },
    {
      "heading": "Test the range",
      "body": [
        "Try an empty sequence, no matches, all matches, and a value on the boundary. A correct predicate and a valid range matter even when the algorithm call is concise."
      ]
    }
  ],
  "check": {
    "question": "What does count_if count?",
    "options": [
      "Only the first element",
      "Elements for which its predicate is true",
      "The number of compiler warnings"
    ],
    "answer": 1,
    "feedback": "count_if evaluates the predicate for elements in the supplied range."
  },
  "exercise": {
    "prompt": "How many values in [1, 3, 4] are greater than 2?",
    "hints": [
      "Compare each value with 2.",
      "The boundary is strictly greater."
    ],
    "solution": "Two values, 3 and 4, satisfy the predicate."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/algorithm.html"
    }
  ]
};

export default lesson;
