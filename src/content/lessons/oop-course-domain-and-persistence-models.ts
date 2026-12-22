import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-domain-and-persistence-models",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Domain and Storage Models",
  "duration": "15–25 min",
  "summary": "Keep business rules clear across storage boundaries.",
  "objectives": [
    "Keep business rules clear across storage boundaries.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Understand the boundary",
      "body": "The project stores copies in a Python dictionary. A persistent version would need a mapping between stored records and domain objects without letting a database representation bypass the borrowing rules."
    },
    {
      "heading": "Consider concurrent requests",
      "body": "Two processes can both read an available copy before either writes. A domain check alone does not make the combined storage operation atomic."
    },
    {
      "heading": "Add integration tests",
      "body": "When introducing a real database, test mapping, invalid historical records, transactions, and concurrent borrow attempts using the chosen database’s documented behavior."
    }
  ],
  "check": {
    "question": "Why is a domain-level availability check alone insufficient for concurrent requests?",
    "options": [
      "A database automatically knows every domain rule",
      "Two callers may read the same old state unless storage coordinates the update",
      "A Python object guarantees a transaction across processes",
      "Concurrency makes validation unnecessary"
    ],
    "answer": 1,
    "feedback": "Concurrent reads and writes need an appropriate atomic storage boundary."
  },
  "exercise": {
    "prompt": "What should a persistence adapter do with invalid stored data?",
    "hints": [
      "Should invalid data silently become a valid object?",
      "How will operators find the problem?"
    ],
    "solution": "Apply an explicit validation or migration policy and report or handle invalid records according to the application contract."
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
