import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-ownership",
  "pathSlug": "cpp-programming-foundations",
  "title": "Manage Resources With RAII",
  "duration": "20–30 min",
  "summary": "Connect resource cleanup to object lifetime.",
  "objectives": [
    "Connect resource cleanup to object lifetime.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Identify the owner",
      "body": [
        "An owner is responsible for releasing a resource. std::string, std::vector, file streams, and lock guards manage particular resources through their lifetimes. Prefer a standard owner when it expresses the intended relationship."
      ]
    },
    {
      "heading": "Use scope to simplify cleanup",
      "body": [
        "When a fully constructed automatic owner leaves scope during normal execution or ordinary exception unwinding, its destructor performs its documented cleanup. Abrupt termination does not promise the same unwinding behavior."
      ]
    },
    {
      "heading": "Borrow carefully",
      "body": [
        "References and non-owning pointers can provide access without ownership. They do not generally keep the target alive. Review whether a stored callback, view, or iterator can outlive or be invalidated by its owner."
      ]
    }
  ],
  "check": {
    "question": "What does RAII connect?",
    "options": [
      "Every resource to a global variable",
      "A resource’s management to an owning object’s lifetime",
      "All errors to an automatic retry"
    ],
    "answer": 1,
    "feedback": "RAII ties resource management to object lifetime."
  },
  "exercise": {
    "prompt": "Why can a local file stream be safer than a manually closed raw handle?",
    "hints": [
      "Think about an early return.",
      "Who closes the file when scope ends?"
    ],
    "solution": "The stream manages the file and closes it when its lifetime ends, including ordinary unwinding paths."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-resource"
    }
  ]
};

export default lesson;
