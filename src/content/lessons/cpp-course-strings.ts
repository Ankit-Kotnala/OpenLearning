import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-strings",
  "pathSlug": "cpp-programming-foundations",
  "title": "Process Text Carefully",
  "duration": "20–30 min",
  "summary": "Work with strings while stating what counts as a character or word.",
  "objectives": [
    "Work with strings while stating what counts as a character or word.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Use an owning string",
      "body": [
        "std::string manages a sequence of char values. Check bounds before indexing and remember that at can report an invalid index with an exception. An empty string has no first character."
      ]
    },
    {
      "heading": "State the text contract",
      "body": [
        "UTF-8 characters can occupy multiple bytes, so a string’s size is not necessarily the number of visible characters. The course project deliberately defines words using ASCII letters and digits; other bytes are separators. This is a teaching constraint, not Unicode-aware segmentation."
      ]
    },
    {
      "heading": "Project connection",
      "body": [
        "Build one word at a time and normalize ASCII uppercase letters to lowercase. Test punctuation, digits, repeated words, and a final word without a trailing newline. Document how non-ASCII input is handled."
      ]
    }
  ],
  "check": {
    "question": "What does std::string::size measure for a UTF-8 string?",
    "options": [
      "The number of visible characters in every language",
      "The number of char elements, commonly bytes",
      "The number of words automatically"
    ],
    "answer": 1,
    "feedback": "A UTF-8 character can span multiple bytes, so size is not a universal character count."
  },
  "exercise": {
    "prompt": "Under the project’s ASCII rule, how are the words in “Hi, HI!” counted?",
    "hints": [
      "Treat punctuation as separators.",
      "Normalize ASCII uppercase letters."
    ],
    "solution": "Both tokens normalize to hi, so the result is hi: 2."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/string/basic_string.html"
    }
  ]
};

export default lesson;
