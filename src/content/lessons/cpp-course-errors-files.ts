import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-errors-files",
  "pathSlug": "cpp-programming-foundations",
  "title": "Read Files and Handle Errors",
  "duration": "20–30 min",
  "summary": "Check file operations and keep failure separate from valid empty data.",
  "objectives": [
    "Check file operations and keep failure separate from valid empty data.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Open and check",
      "body": [
        "A file stream manages its resource, but opening a path can fail. Check the stream before reading, report a useful error, and return a nonzero status for a failed command-line operation."
      ]
    },
    {
      "heading": "Read incrementally",
      "body": [
        "A read loop can process input without loading the entire file at once. After the loop, distinguish normal end of input from a read error. An empty file is a valid input in the text-index project and has its own result."
      ]
    },
    {
      "heading": "Avoid partial success",
      "body": [
        "Accumulate counts while reading and print them only if the read completes successfully. Test a missing file, an empty file, punctuation-only input, and a final word without a separator."
      ]
    }
  ],
  "check": {
    "question": "Is an empty file the same as a failed open?",
    "options": [
      "Yes, both always mean the path is missing",
      "No; the program should distinguish them",
      "Yes, a valid file must contain a word"
    ],
    "answer": 1,
    "feedback": "A successful open can produce no words; a failed open is an error."
  },
  "exercise": {
    "prompt": "What should the text index do for a missing file?",
    "hints": [
      "Check the stream immediately after opening.",
      "Use an error status and a clear message."
    ],
    "solution": "Report that the file could not be opened, return a nonzero status, and avoid printing a successful count."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/io/basic_ifstream.html"
    }
  ]
};

export default lesson;
