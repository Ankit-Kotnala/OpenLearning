import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-retrieval-pipeline",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Building a Retrieval Pipeline",
  "duration": "22 min",
  "summary": "Plan ingestion, search, citation, access control, and evaluation for grounded answers.",
  "objectives": [
    "Describe ingestion and retrieval steps",
    "Identify failures at each stage of a retrieval workflow"
  ],
  "prerequisite": "Understand retrieval and embeddings.",
  "sections": [
    {
      "heading": "Ingest trustworthy material",
      "body": [
        "Choose sources the application is allowed to use. Extract text, preserve document identity, version, access rules, and useful context, and split long material into passages.",
        "A chunk that is too small may lose context; one that is too large may be hard to retrieve or fit in a request. Evaluate chunking choices against actual tasks."
      ]
    },
    {
      "heading": "Find permitted evidence",
      "body": [
        "A search system can use keywords, embeddings, or both to rank candidates. Filter by the user’s permissions before protected content is exposed to the application or model.",
        "Record which passage and version was used. An index can become stale when sources or permissions change, so define an update process."
      ]
    },
    {
      "heading": "Generate and cite",
      "body": [
        "Supply the retrieved passages with the question, request a supported answer, and provide a way to show or link to the relevant source. If evidence is missing or conflicting, say so.",
        "A citation is not automatic verification. Check that the passage supports the claim and that users can access the cited material."
      ]
    },
    {
      "heading": "Test each stage",
      "body": [
        "Evaluate retrieval on questions with known relevant passages, then evaluate the generated answer separately for support, completeness, and appropriate abstention. Include no-answer cases.",
        "Monitor source freshness, authorization failures, latency, and reviewed errors. Restrict logs to what the system needs."
      ]
    }
  ],
  "recap": [
    "Describe ingestion and retrieval steps",
    "Identify failures at each stage of a retrieval workflow"
  ],
  "check": {
    "question": "Why keep the source version with a retrieved passage?",
    "options": [
      "It helps reviewers trace which evidence was used",
      "It guarantees the answer is correct",
      "It removes the need for authorization"
    ],
    "answer": 0,
    "feedback": "Source identity and version support traceability; evidence and permissions still require checks."
  },
  "exercise": {
    "prompt": "A correct answer exists in a document but is missing from the model context. Which stage should you inspect first?",
    "hints": [
      "Was the document ingested and indexed?",
      "Did retrieval return the relevant passage?"
    ],
    "solution": "Inspect ingestion, chunking, permissions, and retrieval ranking. Then test generation separately after the relevant passage is supplied."
  },
  "sources": [
    {
      "label": "Google Cloud: retrieval-augmented generation",
      "url": "https://cloud.google.com/use-cases/retrieval-augmented-generation"
    }
  ]
};

export default lesson;
