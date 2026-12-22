import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-interfaces-and-contracts",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Interfaces and Contracts",
  "duration": "15–25 min",
  "summary": "Specify what collaborators promise to callers.",
  "objectives": [
    "Specify what collaborators promise to callers.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "A policy boundary",
      "body": "The lending model asks a policy for a due date. Its contract requires a date no earlier than checkout; the copy verifies that returned value before updating state."
    },
    {
      "heading": "Syntax versus behavior",
      "body": "A type signature can describe the shape of a collaborator. A useful contract also explains valid inputs, outputs, side effects, and failure behavior."
    },
    {
      "heading": "Test alternatives",
      "body": "Try a 14-day policy and a policy returning an invalid earlier date. The latter must be rejected without leaving an active loan."
    }
  ],
  "check": {
    "question": "What extra information can an interface contract provide beyond a method name?",
    "options": [
      "Valid inputs, outcomes, and failure behavior",
      "The physical location of every caller",
      "A guarantee that implementations never need testing",
      "A requirement that every implementation use the same fields"
    ],
    "answer": 0,
    "feedback": "Behavioral expectations let callers and implementers coordinate."
  },
  "exercise": {
    "prompt": "What must a due-date policy promise?",
    "hints": [
      "Compare its result with checkout.",
      "What type should the result have?"
    ],
    "solution": "It returns a date on or after checkout, or reports a documented failure."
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
