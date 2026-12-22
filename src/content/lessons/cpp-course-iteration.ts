import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-iteration",
  "pathSlug": "cpp-programming-foundations",
  "title": "Iterate Without Invalidating Access",
  "duration": "20–30 min",
  "summary": "Use range-based loops and half-open iterator ranges.",
  "objectives": [
    "Use range-based loops and half-open iterator ranges.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Read a range",
      "body": [
        "A standard iterator range is often [begin, end), where end is one past the last element and is not dereferenceable. An empty range has equal begin and end positions."
      ]
    },
    {
      "heading": "Pick a loop variable",
      "body": [
        "Use a value when an independent copy is wanted, const auto& to inspect an existing element, or auto& when mutation is intentional. These choices communicate whether changes can affect the original element."
      ]
    },
    {
      "heading": "Avoid invalidation",
      "body": [
        "Some container modifications invalidate iterators and references. Growing a vector may reallocate it, so appending to the same vector during a range-based iteration requires a safer design. Consider a separate result or an operation suited to the container."
      ]
    }
  ],
  "check": {
    "question": "What does end() represent in a typical half-open range?",
    "options": [
      "A position after the last element",
      "The last element itself",
      "An element that is always safe to dereference"
    ],
    "answer": 0,
    "feedback": "The end iterator is a boundary, not an element."
  },
  "exercise": {
    "prompt": "Why can appending to a vector during a range-based loop be unsafe?",
    "hints": [
      "A range-based loop uses iterators.",
      "What can reallocation do to them?"
    ],
    "solution": "A reallocation can invalidate the loop’s iterators or references. Use a safe strategy that does not rely on invalidated access."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/iterator.html"
    }
  ]
};

export default lesson;
