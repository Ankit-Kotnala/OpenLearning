import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-adapting-language-models",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Pretraining, Fine-Tuning and Retrieval",
  "duration": "20 min",
  "summary": "Compare ways to adapt a language-model application to a task.",
  "objectives": [
    "Distinguish prompting, retrieval, and fine-tuning",
    "Describe their different data and evaluation needs"
  ],
  "prerequisite": "Understand language models and retrieval.",
  "sections": [
    {
      "heading": "Pretraining and inference",
      "body": [
        "Pretraining adjusts a model’s parameters using a broad training objective and data. At inference time, an application supplies a prompt or other context to the trained model.",
        "A prompt can direct a response for a request, but it does not necessarily change the model’s parameters or create lasting memory."
      ]
    },
    {
      "heading": "Add information with retrieval",
      "body": [
        "Retrieval finds relevant permitted material and supplies it with a request. This can support answers about a changing document collection without retraining model weights for every document update.",
        "It still needs quality checks, access control, source maintenance, and handling for missing or conflicting evidence."
      ]
    },
    {
      "heading": "Change behavior with fine-tuning",
      "body": [
        "Fine-tuning adjusts a model’s parameters on additional task-specific examples. It can be useful for a particular behavior or format, but it requires appropriate data, evaluation, and operational controls.",
        "It does not guarantee correct answers, erase all unwanted behavior, or automatically provide a source for each claim. Data rights and privacy apply to training examples."
      ]
    },
    {
      "heading": "Choose using evidence",
      "body": [
        "Start with the simplest approach that can meet the need. Compare the same representative cases, including errors and no-answer examples; account for latency, cost, privacy, maintenance, and user impact.",
        "Combining approaches is possible. Reevaluate the complete application after changing a model, prompt, source collection, or training set."
      ]
    }
  ],
  "recap": [
    "Distinguish prompting, retrieval, and fine-tuning",
    "Describe their different data and evaluation needs"
  ],
  "check": {
    "question": "Which approach adjusts model parameters using additional task-specific examples?",
    "options": [
      "Adding a retrieved passage to a single prompt",
      "Fine-tuning",
      "Opening a source link in a browser"
    ],
    "answer": 1,
    "feedback": "Fine-tuning changes parameters; retrieval supplies context at inference time."
  },
  "exercise": {
    "prompt": "A course deadline changes often. Would retrieval from an authorized current course page be a reasonable option? Why?",
    "hints": [
      "Consider how frequently the information changes.",
      "An answer still needs a source and checks."
    ],
    "solution": "Yes, retrieval can provide the current authorized page without retraining for every change. Verify the retrieved passage and say when it does not contain the deadline."
  },
  "sources": [
    {
      "label": "Hugging Face: model training",
      "url": "https://huggingface.co/learn/llm-course/chapter1/4"
    },
    {
      "label": "Google Cloud: retrieval-augmented generation",
      "url": "https://cloud.google.com/use-cases/retrieval-augmented-generation"
    }
  ]
};

export default lesson;
