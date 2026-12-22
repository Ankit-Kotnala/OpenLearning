import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-inheritance-and-substitution",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Inheritance and Substitution",
  "duration": "15–25 min",
  "summary": "Check whether a subtype keeps the base behavior’s promises.",
  "objectives": [
    "Check whether a subtype keeps the base behavior’s promises.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Ask about callers",
      "body": "If a caller relies on a notification contract, an implementation that claims success while discarding the notification may violate expectations."
    },
    {
      "heading": "Look beyond signatures",
      "body": "Matching method names and parameter types do not prove substitutability. Check accepted inputs, outcomes, side effects, errors, and invariants."
    },
    {
      "heading": "Choose the relationship",
      "body": "Use inheritance for a genuine subtype with compatible behavior. Use a focused collaborator when the goal is to vary one responsibility."
    }
  ],
  "check": {
    "question": "What does behavioral substitution require?",
    "options": [
      "The subtype has identical private fields",
      "The subtype can reject any formerly valid input",
      "A subtype preserves the relevant expectations of its base contract",
      "Every subtype must inherit implementation code"
    ],
    "answer": 2,
    "feedback": "Callers should be able to rely on the promised behavior."
  },
  "exercise": {
    "prompt": "Why can a sender that silently discards messages break a contract?",
    "hints": [
      "What does a success result mean?",
      "What did the caller expect?"
    ],
    "solution": "If success promises delivery or acceptance, silently discarding the message violates that observable promise."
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
