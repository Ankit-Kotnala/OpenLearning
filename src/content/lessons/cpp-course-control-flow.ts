import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-control-flow",
  "pathSlug": "cpp-programming-foundations",
  "title": "Make Decisions and Repeat Work",
  "duration": "20–30 min",
  "summary": "Trace conditions and loops, including their boundaries.",
  "objectives": [
    "Trace conditions and loops, including their boundaries.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Define the rule",
      "body": [
        "Write the expected result for an empty range and for a small normal case before implementing a loop. Decide whether an endpoint is included. A clear condition helps prevent missing an item or stepping beyond a valid range."
      ]
    },
    {
      "heading": "Trace a loop",
      "body": [
        "Track the starting value, the condition, each update, and the accumulated result. A range-based loop is useful when visiting every element and no index is required. Stop and inspect a failed input operation rather than continuing with an invalid value."
      ]
    },
    {
      "heading": "Project connection",
      "body": [
        "A text-index loop reads characters until the stream no longer supplies them. It must also process a final word when the file ends without a separator. An empty file is a separate case worth testing."
      ]
    }
  ],
  "check": {
    "question": "Why test a loop with an empty input?",
    "options": [
      "It proves every non-empty input is correct",
      "It automatically prevents all overflow",
      "It checks the zero-iteration boundary"
    ],
    "answer": 2,
    "feedback": "An empty input reveals whether the loop and its result handle zero iterations correctly."
  },
  "exercise": {
    "prompt": "A file ends immediately after a word. What must a word-count loop do after reading finishes?",
    "hints": [
      "The current word may still be buffered.",
      "A final separator is not guaranteed."
    ],
    "solution": "If a word is buffered, add it to the counts after the loop; also check for a read error."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/language/statements.html"
    }
  ]
};

export default lesson;
