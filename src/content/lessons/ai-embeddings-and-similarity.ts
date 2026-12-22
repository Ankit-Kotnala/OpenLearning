import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-embeddings-and-similarity",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Embeddings and Similarity",
  "duration": "22 min",
  "summary": "Understand vector representations and how similarity search can support retrieval.",
  "objectives": [
    "Describe an embedding as a vector",
    "Explain a similarity search limitation"
  ],
  "prerequisite": "Understand features and retrieval.",
  "sections": [
    {
      "heading": "Represent information as numbers",
      "body": [
        "An embedding is a vector of numbers produced by a model to represent an item such as text, an image, or a user interaction. A particular embedding model is trained to make its representations useful for certain relationships or tasks.",
        "The numbers are not human-readable definitions, and the model’s notion of similarity reflects its training and design."
      ]
    },
    {
      "heading": "Compare vectors",
      "body": [
        "A retrieval system can embed a query and candidate passages, then rank passages using a compatible similarity measure such as cosine similarity. Cosine compares vector direction; it is undefined for a zero-length vector.",
        "Use the same compatible embedding model and preprocessing for indexed content and queries. A high similarity score is not a probability that a claim is true."
      ]
    },
    {
      "heading": "Build a searchable collection",
      "body": [
        "Split authorized documents into passages, retain source identifiers and permissions, and create representations for them. Query only content the user is allowed to access.",
        "Chunk boundaries and retrieval limits affect whether a complete answer is found. Keyword search and vector search can complement each other."
      ]
    },
    {
      "heading": "Evaluate and maintain",
      "body": [
        "Test whether relevant passages appear for representative questions, including synonyms and no-answer cases. Then separately check whether an answer is supported by those passages.",
        "Re-index when the source collection or embedding model changes, and monitor privacy, access control, and quality."
      ]
    }
  ],
  "recap": [
    "Describe an embedding as a vector",
    "Explain a similarity search limitation"
  ],
  "check": {
    "question": "Does a high embedding similarity score prove a passage is factually correct?",
    "options": [
      "Yes, it is a probability of truth",
      "Yes, all similar passages support every claim",
      "No; it indicates similarity under a particular representation and measure"
    ],
    "answer": 2,
    "feedback": "Similarity is a retrieval signal; the claim and supporting evidence still need review."
  },
  "exercise": {
    "prompt": "A retrieved passage is relevant but comes from a document the user cannot access. What should the application do?",
    "hints": [
      "Consider access before disclosure.",
      "Similarity does not grant permission."
    ],
    "solution": "Do not disclose it. Enforce the user’s permissions independently when searching and returning passages."
  },
  "sources": [
    {
      "label": "Google: embeddings",
      "url": "https://developers.google.com/machine-learning/crash-course/embeddings"
    }
  ]
};

export default lesson;
