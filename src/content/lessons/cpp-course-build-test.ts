import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-build-test",
  "pathSlug": "cpp-programming-foundations",
  "title": "Build and Test a C++ Project",
  "duration": "20–30 min",
  "summary": "Use warnings, reproducible commands, and useful test cases.",
  "objectives": [
    "Use warnings, reproducible commands, and useful test cases.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Record the build",
      "body": [
        "Write down the compiler, C++ standard, source files, and command. Include headers that declare the names used by each source file. A linker error can mean a required definition or source file was omitted."
      ]
    },
    {
      "heading": "Run meaningful tests",
      "body": [
        "Compare outputs and exit codes with expected results for normal, empty, invalid, and boundary inputs. A program that compiles can still be wrong. Keep a small sample that another learner can reproduce."
      ]
    },
    {
      "heading": "Use tools as evidence",
      "body": [
        "Warnings and sanitizers can reveal problems on supported toolchains and executed paths. A clean run does not prove every path is safe. Investigate the underlying lifetime, bounds, or logic issue rather than only silencing a message."
      ]
    }
  ],
  "check": {
    "question": "What does a clean sanitizer run establish?",
    "options": [
      "No supported error was detected on the exercised paths",
      "The program has no bugs on any input",
      "All future compiler versions behave identically"
    ],
    "answer": 0,
    "feedback": "Sanitizers provide evidence for executed paths, not a proof of complete correctness."
  },
  "exercise": {
    "prompt": "Name three text-index tests besides a normal input.",
    "hints": [
      "Consider empty data and invalid paths.",
      "Consider a file without a final separator."
    ],
    "solution": "Test an empty file, a missing file, and a final word without a trailing newline; also test repeated words and punctuation."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://clang.llvm.org/docs/AddressSanitizer.html"
    }
  ]
};

export default lesson;
