import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-generation-settings",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Generation Settings and Repeatability",
  "duration": "18 min",
  "summary": "Understand output variation, sampling settings, and evaluation implications.",
  "objectives": [
    "Explain why generated outputs may vary",
    "Treat decoding settings and model versions as part of an experiment"
  ],
  "prerequisite": "Understand tokens and language-model generation.",
  "sections": [
    {
      "heading": "Generating a response",
      "body": [
        "A language model assigns scores to possible next tokens based on its context. A decoding procedure selects tokens to produce the output; different models and services expose different controls.",
        "Some decoding strategies sample among possible tokens, while others choose more deterministically. A fluent output can be wrong regardless of the strategy."
      ]
    },
    {
      "heading": "Temperature and other limits",
      "body": [
        "Temperature changes how concentrated a sampling distribution is when a provider supports it. Higher values often allow more variation; lower values often make high-scoring choices more likely.",
        "A low setting does not prove correctness or guarantee the same answer across implementations, model versions, or all repeated runs. Output length limits and context limits also affect results."
      ]
    },
    {
      "heading": "Record the experiment",
      "body": [
        "When comparing prompts or models, record the model identifier, version if available, settings, source data, and evaluation cases. Repeat tests when variation is relevant.",
        "Compare distributions and important failure examples rather than choosing one attractive response. Protect private data in logs."
      ]
    },
    {
      "heading": "Select settings for the task",
      "body": [
        "Creative brainstorming and extracting a field from a source may have different consistency needs. Choose a setting based on measured quality and product requirements, not a universal rule.",
        "Validate format and evidence separately. Adjusting a sampling setting is not a security control or a replacement for authorization."
      ]
    }
  ],
  "recap": [
    "Explain why generated outputs may vary",
    "Treat decoding settings and model versions as part of an experiment"
  ],
  "check": {
    "question": "What does a low sampling temperature guarantee?",
    "options": [
      "Every response is a verified fact",
      "No application checks are needed",
      "It does not by itself guarantee factual correctness"
    ],
    "answer": 2,
    "feedback": "Sampling controls affect token selection, not the truth of generated claims."
  },
  "exercise": {
    "prompt": "Two prompt versions use different model versions and evaluation cases. Why is their comparison hard to interpret?",
    "hints": [
      "Identify all the changed variables.",
      "Use the same cases and settings where possible."
    ],
    "solution": "Changes in the model and examples could explain the result. Compare on the same representative cases and document the model and decoding settings."
  },
  "sources": [
    {
      "label": "Google: introduction to large language models",
      "url": "https://developers.google.com/machine-learning/crash-course/llm"
    }
  ]
};

export default lesson;
