import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-dependency-inversion",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Dependencies and Inversion",
  "duration": "15–25 min",
  "summary": "Keep a policy separate from details that can vary.",
  "objectives": [
    "Keep a policy separate from details that can vary.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Make the dependency visible",
      "body": "BookCopy receives a loan policy at construction. A reader can see that the copy needs due-date behavior, and a test can supply a predictable policy."
    },
    {
      "heading": "Keep responsibilities separate",
      "body": "The copy owns its state transition. The policy calculates a date; it does not borrow the copy or manage the library collection."
    },
    {
      "heading": "Test the real boundary",
      "body": "Check a real fixed-days policy and a deliberately invalid policy. An injected fake should not replace tests of the real implementation."
    }
  ],
  "check": {
    "question": "What is constructor injection?",
    "options": [
      "Making every variable global",
      "Supplying a required collaborator when creating an object",
      "Creating a new class for each method",
      "Changing a field directly after every call"
    ],
    "answer": 1,
    "feedback": "The caller passes the dependency at construction."
  },
  "exercise": {
    "prompt": "Why test the real policy as well as a fake?",
    "hints": [
      "What behavior does the fake represent?",
      "Could the real implementation contain a defect?"
    ],
    "solution": "A fake exercises the caller’s response to that fake; the real policy still needs its own tests."
  },
  "sources": [
    {
      "label": "Python: classes",
      "url": "https://docs.python.org/3/tutorial/classes.html"
    },
    {
      "label": "Dev.java: objects and classes",
      "url": "https://dev.java/learn/language/oop/classes/"
    }
  ]
};

export default lesson;
