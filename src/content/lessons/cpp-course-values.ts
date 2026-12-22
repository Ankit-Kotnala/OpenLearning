import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-values",
  "pathSlug": "cpp-programming-foundations",
  "title": "Work With Values and Types",
  "duration": "20–30 min",
  "summary": "Initialize values and reason about numeric operations.",
  "objectives": [
    "Initialize values and reason about numeric operations.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Choose and initialize",
      "body": [
        "Use a type that represents the data and initialize each variable before reading it. Braced initialization can reveal many narrowing conversions. Give a quantity a meaningful name and unit."
      ]
    },
    {
      "heading": "Predict arithmetic",
      "body": [
        "Integer division discards the fractional part. If an average should be fractional, deliberately convert an operand to a suitable floating-point type before dividing. Check a divisor and the range of arithmetic; signed integer overflow is undefined behavior."
      ]
    },
    {
      "heading": "Project connection",
      "body": [
        "The text index will store counts. Consider what an empty input means and choose a count type that can represent the intended range. State practical limits rather than assuming a type can hold every possible input."
      ]
    }
  ],
  "check": {
    "question": "What is the result of 9 / 2 when both operands are integers?",
    "options": [
      "4.5",
      "4",
      "5"
    ],
    "answer": 1,
    "feedback": "Integer division discards the fractional part."
  },
  "exercise": {
    "prompt": "How would you obtain 4.5 from dividing 9 by 2?",
    "hints": [
      "At least one operand must use a floating-point type.",
      "Make the conversion explicit."
    ],
    "solution": "For example, static_cast<double>(9) / 2 evaluates to 4.5."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/language/operator_arithmetic.html"
    }
  ]
};

export default lesson;
