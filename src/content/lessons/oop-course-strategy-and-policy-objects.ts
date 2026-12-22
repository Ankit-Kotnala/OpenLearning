import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-strategy-and-policy-objects",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Strategies and Policy Objects",
  "duration": "15–25 min",
  "summary": "Represent a changing rule as an explicit collaborator.",
  "objectives": [
    "Represent a changing rule as an explicit collaborator.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Vary one rule",
      "body": "FixedDaysPolicy stores a positive number of days and calculates checkout plus that period. Another policy could implement a different documented calculation without changing BookCopy."
    },
    {
      "heading": "Keep the contract explicit",
      "body": "The returned value must be a date on or after checkout. A policy returning an earlier date is rejected before an active loan is set."
    },
    {
      "heading": "Avoid unnecessary objects",
      "body": "For a rule that never varies, a simple function might be easier to understand. Introduce a strategy when its variation earns the extra boundary."
    }
  ],
  "check": {
    "question": "What does a strategy object represent?",
    "options": [
      "A replaceable behavior behind a shared contract",
      "A guarantee that no validation is needed",
      "The identity of every object in a program",
      "A database backup"
    ],
    "answer": 0,
    "feedback": "A strategy encapsulates a varying decision or algorithm."
  },
  "exercise": {
    "prompt": "Why should BookCopy validate the policy result?",
    "hints": [
      "Can a collaborator be defective?",
      "When should state change?"
    ],
    "solution": "A collaborator can violate its contract; validation before mutation protects the copy’s invariant."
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
