import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-templates",
  "pathSlug": "cpp-programming-foundations",
  "title": "Write a Generic Function",
  "duration": "20–30 min",
  "summary": "Understand template requirements through a small example.",
  "objectives": [
    "Understand template requirements through a small example.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Generalize deliberately",
      "body": [
        "A function template describes a family of functions. Start with a clear operation and explain what the type must support, such as comparison or copying."
      ]
    },
    {
      "heading": "Understand deduction",
      "body": [
        "The compiler deduces template arguments from a suitable call and forms an appropriate specialization. Calls with incompatible types may need an explicit common type or conversion; check the consequences of that conversion."
      ]
    },
    {
      "heading": "Test the contract",
      "body": [
        "Test the intended types, equal values, and boundary cases. C++20 concepts can express many constraints, while this course’s sample programs use a C++17 baseline."
      ]
    }
  ],
  "check": {
    "question": "What can prevent a template from working with a type?",
    "options": [
      "All templates accept all types",
      "The type has a name",
      "The type may lack an operation the template uses"
    ],
    "answer": 2,
    "feedback": "A generic operation still has requirements on its arguments."
  },
  "exercise": {
    "prompt": "A generic larger function uses left < right and returns a value. What should its contract mention?",
    "hints": [
      "Which operation is used?",
      "How is the result returned?"
    ],
    "solution": "The type needs a suitable comparison and the value operations needed to return the chosen result."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/language/templates.html"
    }
  ]
};

export default lesson;
