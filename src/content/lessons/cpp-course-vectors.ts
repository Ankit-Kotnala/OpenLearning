import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-vectors",
  "pathSlug": "cpp-programming-foundations",
  "title": "Store Items in a Vector",
  "duration": "20–30 min",
  "summary": "Create, inspect, and safely access a dynamic sequence.",
  "objectives": [
    "Create, inspect, and safely access a dynamic sequence.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Own a sequence",
      "body": [
        "std::vector owns a variable-size sequence of elements. Add an item with push_back and inspect size before accessing a position. Valid indexes run from zero up to, but excluding, size."
      ]
    },
    {
      "heading": "Choose access deliberately",
      "body": [
        "at checks its index and can throw std::out_of_range. Unchecked operator[] requires a valid index; invalid access is undefined behavior. Do not treat capacity as the number of initialized elements."
      ]
    },
    {
      "heading": "Understand changes",
      "body": [
        "A vector may reallocate when it grows, invalidating existing references, pointers, and iterators. Do not keep an element reference across an operation that may invalidate it. Test the empty vector and the first and last valid positions."
      ]
    }
  ],
  "check": {
    "question": "What is the last valid index of a vector with three elements?",
    "options": [
      "3",
      "1",
      "2"
    ],
    "answer": 2,
    "feedback": "Indexes are 0, 1, and 2."
  },
  "exercise": {
    "prompt": "A vector is empty. Is values[0] valid?",
    "hints": [
      "Compare index 0 with the size.",
      "Unchecked access still has a precondition."
    ],
    "solution": "No. There is no element at index 0; check for an empty vector before accessing it."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/container/vector.html"
    }
  ]
};

export default lesson;
