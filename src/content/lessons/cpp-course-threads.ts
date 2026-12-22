import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-threads",
  "pathSlug": "cpp-programming-foundations",
  "title": "Understand Shared State and Threads",
  "duration": "20–30 min",
  "summary": "Recognize a data race and manage thread lifetimes.",
  "objectives": [
    "Recognize a data race and manage thread lifetimes.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Start with the shared data",
      "body": [
        "Two unsynchronized conflicting accesses to the same memory, with at least one write, can form a data race. A data race is undefined behavior. Consider avoiding shared mutable state before adding coordination."
      ]
    },
    {
      "heading": "Protect an invariant",
      "body": [
        "A mutex and scoped lock can coordinate access when every relevant access follows the same locking rule. An atomic can suit some operations but does not automatically protect a multi-step invariant."
      ]
    },
    {
      "heading": "Finish before destroying state",
      "body": [
        "A thread that borrows local data must not outlive it. Join or otherwise manage threads and their error paths. Test repeated runs and use supported tools as aids, not as proof of race freedom."
      ]
    }
  ],
  "check": {
    "question": "Why is an unsynchronized shared counter increment unsafe?",
    "options": [
      "The compiler always makes it indivisible",
      "Its conflicting read and write operations can form a data race",
      "A thread can never share memory"
    ],
    "answer": 1,
    "feedback": "A shared increment needs appropriate synchronization."
  },
  "exercise": {
    "prompt": "Why should a thread be joined before a local object it references is destroyed?",
    "hints": [
      "Consider the object’s lifetime.",
      "Can the thread still access it after the scope ends?"
    ],
    "solution": "Joining waits for completion so the thread no longer uses the referenced local when its lifetime ends."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/thread.html"
    }
  ]
};

export default lesson;
