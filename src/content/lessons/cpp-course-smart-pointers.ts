import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-smart-pointers",
  "pathSlug": "cpp-programming-foundations",
  "title": "Choose a Dynamic Owner",
  "duration": "20–30 min",
  "summary": "Use unique ownership and recognize when sharing needs care.",
  "objectives": [
    "Use unique ownership and recognize when sharing needs care.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Start with ordinary values",
      "body": [
        "Use an ordinary object or container when its lifetime fits the design. Dynamic allocation is useful for some ownership and polymorphism needs, but it is not required for every object."
      ]
    },
    {
      "heading": "Use unique ownership",
      "body": [
        "std::unique_ptr expresses exclusive ownership and can transfer that ownership through a move. std::make_unique creates an owner conveniently. A raw pointer obtained from an owner is a borrower and must not outlive the object."
      ]
    },
    {
      "heading": "Share only when needed",
      "body": [
        "std::shared_ptr represents shared ownership and can create a cycle if owners refer to each other. A weak_ptr can express an appropriate non-owning relationship. Define who owns each resource before selecting a pointer type."
      ]
    }
  ],
  "check": {
    "question": "Which type expresses exclusive dynamic ownership?",
    "options": [
      "std::unique_ptr",
      "A raw pointer with no documented contract",
      "std::weak_ptr"
    ],
    "answer": 0,
    "feedback": "unique_ptr is an exclusive owning smart pointer."
  },
  "exercise": {
    "prompt": "Two objects own each other with shared_ptr. What risk should you investigate?",
    "hints": [
      "Can either ownership count reach zero?",
      "Could one relationship be non-owning?"
    ],
    "solution": "The ownership cycle can keep both objects alive. Consider a weak, non-owning relationship where the design permits it."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/memory/unique_ptr.html"
    }
  ]
};

export default lesson;
