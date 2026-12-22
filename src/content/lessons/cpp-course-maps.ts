import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-maps",
  "pathSlug": "cpp-programming-foundations",
  "title": "Count Items With a Map",
  "duration": "20–30 min",
  "summary": "Build deterministic counts using key-value storage.",
  "objectives": [
    "Build deterministic counts using key-value storage.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Choose a representation",
      "body": [
        "A map can associate each word with a count. std::map maintains keys in comparator order; std::unordered_map does not promise sorted iteration. Choose based on the output and lookup requirements."
      ]
    },
    {
      "heading": "Increment a count",
      "body": [
        "For a map with integer counts, operator[] inserts a value-initialized count for a missing key. Incrementing that entry counts the first occurrence. Use find for an inspection that should not insert an entry."
      ]
    },
    {
      "heading": "Project connection",
      "body": [
        "Normalize a completed word before incrementing its count. Print the ordered map only after the input has been read successfully, so a read failure does not appear to be a complete report."
      ]
    }
  ],
  "check": {
    "question": "What can map[key] do when key is missing?",
    "options": [
      "Always leave the map unchanged",
      "Automatically sort the input file",
      "Insert a value-initialized mapped value"
    ],
    "answer": 2,
    "feedback": "operator[] inserts a mapped value if the key is absent."
  },
  "exercise": {
    "prompt": "What are the counts for cat, dog, cat?",
    "hints": [
      "Start each new count at zero.",
      "Increment on every occurrence."
    ],
    "solution": "cat has count 2 and dog has count 1."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/container/map.html"
    }
  ]
};

export default lesson;
