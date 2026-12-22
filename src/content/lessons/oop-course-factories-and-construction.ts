import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-factories-and-construction",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Factories and Construction",
  "duration": "15–25 min",
  "summary": "Centralize complex creation when it improves clarity.",
  "objectives": [
    "Centralize complex creation when it improves clarity.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Use the simplest creation path",
      "body": "BookCopy(\"C-1\", \"The Little Book\", FixedDaysPolicy(14)) makes the copy’s required collaborators visible. There is no need for a factory merely to call this constructor."
    },
    {
      "heading": "Introduce a factory for a reason",
      "body": "If an application needs several named configurations, a creation function can validate configuration and choose the policy in one place."
    },
    {
      "heading": "Review ownership",
      "body": "A factory that opens a resource must explain who closes it. The local project creates only in-memory objects."
    }
  ],
  "check": {
    "question": "When can a factory be useful?",
    "options": [
      "Whenever a class has any constructor",
      "When it clarifies complex creation or selects a documented implementation",
      "When it hides resource ownership from callers",
      "To replace all input validation"
    ],
    "answer": 1,
    "feedback": "A factory should provide a meaningful creation boundary."
  },
  "exercise": {
    "prompt": "What should a factory explain if it opens a file?",
    "hints": [
      "Who uses the file?",
      "Who closes it?"
    ],
    "solution": "It should make ownership and cleanup responsibilities clear to callers."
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
