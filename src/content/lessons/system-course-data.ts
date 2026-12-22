import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-data",
  "pathSlug": "system-design-foundations",
  "title": "Model Data and Access",
  "duration": "20–30 min",
  "summary": "Choose data structures and indexes around actual operations.",
  "objectives": [
    "Choose data structures and indexes around actual operations.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "List operations",
      "body": "Describe create, read, list, update, and delete operations, including ordering, pagination, ownership, and consistency requirements."
    },
    {
      "heading": "Consider indexes",
      "body": "An index can help suitable queries but consumes storage and can add write work. Measure representative queries and inspect the database’s documented behavior."
    },
    {
      "heading": "Project connection",
      "body": "For a user’s recent books, define the owner key and ordering field. Test empty lists, concurrent updates, and permission changes."
    },
    {
      "heading": "A query-driven model",
      "body": [
        "A simple relational design might have a list row owned by a user and item rows containing a list identifier, title, creation time, and stable item identifier. A query for recent items can filter by the authorized list and order by creation time and identifier.",
        "A composite index may help that access pattern, but check the real execution plan and write cost. For pagination, use a stable tie-breaker and define what happens when items are added or deleted between requests. The database query still needs an ownership check."
      ]
    }
  ],
  "check": {
    "question": "Why not add an index to every field automatically?",
    "options": [
      "Indexes have no cost",
      "Every query uses every index",
      "Indexes can add storage and write overhead without helping important queries"
    ],
    "answer": 2,
    "feedback": "Choose indexes based on measured access patterns."
  },
  "exercise": {
    "prompt": "What should a recent-items query specify besides the user ID?",
    "hints": [
      "Think about ordering.",
      "How will large results be returned?"
    ],
    "solution": "Specify the ordering, pagination behavior, access policy, and handling of concurrent changes."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://www.postgresql.org/docs/current/indexes.html"
    }
  ]
};

export default lesson;
