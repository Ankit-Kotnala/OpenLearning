import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-project",
  "pathSlug": "cpp-programming-foundations",
  "title": "Build the Text Index",
  "duration": "20–30 min",
  "summary": "Combine input, tokenization, counts, errors, and tests.",
  "objectives": [
    "Combine input, tokenization, counts, errors, and tests.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Define the behavior",
      "body": [
        "Accept exactly one file path. Under this introductory project’s rule, ASCII letters and digits form words, uppercase ASCII becomes lowercase, and other bytes are separators. The program is not a Unicode word segmenter."
      ]
    },
    {
      "heading": "Implement the pipeline",
      "body": [
        "Open the file, read incrementally, build a current word, and increment its count when a separator is reached. Flush a final word at end of input. Print an ordered report only after a successful read."
      ]
    },
    {
      "heading": "Verify and explain",
      "body": [
        "Test repeated words, punctuation, an empty file, a missing file, invalid arguments, and an input without a final newline. Document the build command, sample output, error behavior, and text limitations. Compare with the downloadable solution after trying your own."
      ]
    }
  ],
  "check": {
    "question": "Why flush a buffered word after the read loop?",
    "options": [
      "Every file ends with a space",
      "Flushing changes the compiler version",
      "The file may end without a separator"
    ],
    "answer": 2,
    "feedback": "The final word may still be buffered when input ends."
  },
  "exercise": {
    "prompt": "What should happen if the program cannot open the input file?",
    "hints": [
      "Check the file stream.",
      "Do not present an empty count as a successful result."
    ],
    "solution": "Print a clear error, return a nonzero status, and do not print a successful report."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/io.html"
    }
  ]
};

export default lesson;
