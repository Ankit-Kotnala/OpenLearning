import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-cohesion-and-coupling",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Cohesion and Coupling",
  "duration": "15–25 min",
  "summary": "Give objects focused responsibilities and manageable dependencies.",
  "objectives": [
    "Give objects focused responsibilities and manageable dependencies.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Spot mixed responsibilities",
      "body": "A copy object that also formats email campaigns has unrelated reasons to change. Moving the messaging responsibility behind a focused boundary can make each part easier to reason about."
    },
    {
      "heading": "Keep necessary links",
      "body": "The copy depends on a due-date policy because that decision is part of borrowing. The dependency is explicit and small; coupling itself is not automatically a problem."
    },
    {
      "heading": "Review the result",
      "body": "After extracting a collaborator, test the original behavior and check whether the code is genuinely easier to navigate."
    }
  ],
  "check": {
    "question": "What is a sign of low cohesion?",
    "options": [
      "A class mixes unrelated responsibilities that change for different reasons",
      "A class has a clear invariant",
      "A function receives a dependency",
      "A module has a test"
    ],
    "answer": 0,
    "feedback": "Unrelated responsibilities can make changes and tests harder to isolate."
  },
  "exercise": {
    "prompt": "Why not split every method into its own class?",
    "hints": [
      "Consider navigation and indirection.",
      "Does each class have a coherent responsibility?"
    ],
    "solution": "Excessive fragmentation can make a simple flow harder to understand without improving boundaries."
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
