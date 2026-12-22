import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-javascript-fundamentals",
  "pathSlug": "build-your-first-web-app",
  "title": "JavaScript Values and Functions",
  "duration": "22 min",
  "summary": "Read and write small JavaScript functions before connecting them to a page.",
  "objectives": [
    "Use variables, conditions, and functions",
    "Distinguish returning a value from displaying it"
  ],
  "prerequisite": "Know that JavaScript adds behavior to a page.",
  "sections": [
    {
      "heading": "Store and use values",
      "body": [
        "JavaScript values include strings, numbers, booleans, arrays, and objects. Use const for a binding you will not reassign and let when reassignment is needed.",
        "A const object or array can still have mutable contents; const prevents reassignment of the binding itself."
      ]
    },
    {
      "heading": "Make decisions",
      "body": [
        "An if statement runs a block when its condition is true. Use clear comparisons and consider invalid or missing input rather than assuming every value is usable.",
        "The strict equality operator === compares without the type coercion of ==. Be explicit about conversion when reading text from a form."
      ]
    },
    {
      "heading": "Define a function",
      "body": [
        "A function groups a task under a name, accepts inputs, and can return a result. Returning a value is different from printing it or inserting it into a page."
      ],
      "code": {
        "language": "javascript",
        "label": "A small function",
        "source": "function greeting(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greeting(\"Asha\"));",
        "output": "Hello, Asha!"
      }
    },
    {
      "heading": "Experiment and debug",
      "body": [
        "Run the example in a browser console or a local JavaScript environment. Predict the result before changing a value, then compare it with the actual output.",
        "Read the console error and check the line and variable names. Keep functions small enough to test with ordinary and edge-case inputs."
      ]
    }
  ],
  "recap": [
    "Use variables, conditions, and functions",
    "Distinguish returning a value from displaying it"
  ],
  "check": {
    "question": "What does return do in a function?",
    "options": [
      "Automatically inserts text into the page",
      "Sends a value back to the caller and ends that function call",
      "Makes the function run repeatedly"
    ],
    "answer": 1,
    "feedback": "return passes a value back; another operation is needed to display it."
  },
  "exercise": {
    "prompt": "Write a function double that returns twice its numeric input. What should double(3) return?",
    "hints": [
      "Give the function one parameter.",
      "Use return for the result."
    ],
    "solution": "For example: function double(number) { return number * 2; }. double(3) returns 6."
  },
  "sources": [
    {
      "label": "MDN: JavaScript first steps",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting"
    }
  ]
};

export default lesson;
