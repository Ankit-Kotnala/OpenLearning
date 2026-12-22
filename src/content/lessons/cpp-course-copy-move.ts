import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-copy-move",
  "pathSlug": "cpp-programming-foundations",
  "title": "Understand Copying and Ownership Transfer",
  "duration": "20–30 min",
  "summary": "Explain value copies, moves, and the rule of zero.",
  "objectives": [
    "Explain value copies, moves, and the rule of zero.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Copy a value",
      "body": [
        "A copy creates another object according to its type’s copy behavior. Copying a vector of integers creates a separate vector of integer values; copying a container of shared handles can still share underlying objects."
      ]
    },
    {
      "heading": "Move when ownership is transferred",
      "body": [
        "A move-aware operation can transfer resources. std::move enables move-aware overload selection; it does not itself guarantee that a move occurs. A moved-from standard object is generally valid but has an unspecified state unless its contract says more."
      ]
    },
    {
      "heading": "Prefer simple owners",
      "body": [
        "A class composed from appropriate standard owning members often needs no custom destructor or copy and move operations. Test observable behavior and choose unique or shared ownership only when the lifetime requires it."
      ]
    }
  ],
  "check": {
    "question": "What does std::move itself do?",
    "options": [
      "Always transfers every resource immediately",
      "Makes a moved-from vector guaranteed empty",
      "Casts an expression to allow move-aware overload selection"
    ],
    "answer": 2,
    "feedback": "The selected operation determines whether and how a move occurs."
  },
  "exercise": {
    "prompt": "After copying a vector of integers, what happens to the copy when the original element changes?",
    "hints": [
      "Consider which vector owns the copied integers.",
      "This example does not contain shared pointers."
    ],
    "solution": "The copy retains its own integer value; changing the original does not change it."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/utility/move.html"
    }
  ]
};

export default lesson;
