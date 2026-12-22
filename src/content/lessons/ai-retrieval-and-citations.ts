import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-retrieval-and-citations",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Retrieval and Citations",
  "duration": "20 min",
  "summary": "Ground an answer in selected material and inspect retrieval as well as generation.",
  "objectives": [
    "Describe retrieval-augmented generation",
    "Identify retrieval and citation failure modes"
  ],
  "prerequisite": "Know how to verify an answer.",
  "sections": [
    {
      "heading": "Find evidence before answering",
      "body": [
        "Retrieval-augmented generation (RAG) combines a search or retrieval step with generation. An application finds relevant material and supplies it to a model along with the user’s question.",
        "This can make a response more useful and current for a specific collection, but it does not guarantee accuracy or eliminate unsupported answers."
      ]
    },
    {
      "heading": "Prepare and retrieve material",
      "body": [
        "Choose authorized sources, split documents into useful passages, and keep source identifiers and access permissions. Retrieval may use keyword search, embeddings, or a combination.",
        "Test whether relevant passages appear for representative questions. Missing context, stale documents, poor ranking, and access-control mistakes can all cause problems."
      ]
    },
    {
      "heading": "Answer with support",
      "body": [
        "Ask the model to use the retrieved material, cite the relevant passage, and say when the answer is absent. Display a link or excerpt that a reader can inspect.",
        "A cited passage can still be irrelevant, outdated, or misinterpreted. Validate that the passage supports the specific claim and respects the user’s access."
      ]
    },
    {
      "heading": "Test both stages",
      "body": [
        "Measure whether retrieval finds appropriate evidence and separately review whether the generated answer uses it correctly. Include questions with no answer in the collection.",
        "Update sources and reevaluate when documents, search settings, or the model change."
      ]
    }
  ],
  "recap": [
    "Describe retrieval-augmented generation",
    "Identify retrieval and citation failure modes"
  ],
  "check": {
    "question": "Which statement about retrieval-augmented generation is correct?",
    "options": [
      "Retrieved passages still need relevance and support checks",
      "Retrieval guarantees every generated answer is correct",
      "Any retrieved text can be shown to every user"
    ],
    "answer": 0,
    "feedback": "Retrieval provides material, but the application must check relevance, support, and access permissions."
  },
  "exercise": {
    "prompt": "A system cites a real course page that does not mention the answer. Identify two checks that would reveal the failure.",
    "hints": [
      "Inspect the retrieved passage.",
      "Compare the cited passage with the claim."
    ],
    "solution": "Check whether retrieval found the right passage and whether the cited passage actually supports the answer. If not, abstain or ask for review."
  },
  "sources": [
    {
      "label": "Google Cloud: retrieval-augmented generation",
      "url": "https://cloud.google.com/use-cases/retrieval-augmented-generation"
    }
  ]
};

export default lesson;
