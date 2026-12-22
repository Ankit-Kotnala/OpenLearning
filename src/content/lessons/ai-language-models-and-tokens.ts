import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-language-models-and-tokens",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Language Models and Tokens",
  "duration": "20 min",
  "summary": "Understand how language models work with tokens and why fluent text needs checking.",
  "objectives": [
    "Describe tokens and next-token prediction",
    "Explain context limits and the difference between training and a request"
  ],
  "prerequisite": "Understand training and inference.",
  "sections": [
    {
      "heading": "Text becomes tokens",
      "body": [
        "A language model processes text as pieces called tokens. A token may be a word, part of a word, punctuation, or another encoded piece; token counts do not map exactly to word counts.",
        "The model uses its context to estimate possible next tokens. Repeating this step produces an answer. Other model types may also accept images, audio, or other inputs."
      ]
    },
    {
      "heading": "Training and prompting are different",
      "body": [
        "Training adjusts model parameters using a training objective and large collections of examples. At inference time, a request provides context for the model to use; the request does not by itself guarantee a lasting change in the model.",
        "Applications and providers have different settings for retaining or using submitted data. Check the relevant terms and controls before sending information."
      ]
    },
    {
      "heading": "Context has limits",
      "body": [
        "The context window is the amount of input and output a model can process together in a request. An application may shorten old messages or retrieved documents to fit, which can omit useful information.",
        "If a long document is split into pieces, test whether the correct piece is retrieved and whether the surrounding context is preserved."
      ]
    },
    {
      "heading": "Plausible is not proven",
      "body": [
        "A language model can produce a coherent answer that includes invented facts, wrong calculations, or misleading references. Confidence of wording does not establish correctness.",
        "For factual tasks, provide trusted material, check whether the answer is supported, and let the system say when the evidence is insufficient."
      ]
    }
  ],
  "recap": [
    "Describe tokens and next-token prediction",
    "Explain context limits and the difference between training and a request"
  ],
  "check": {
    "question": "What is a token in a language model?",
    "options": [
      "Always exactly one English word",
      "A piece of encoded input or output text",
      "A guarantee that an answer is correct"
    ],
    "answer": 1,
    "feedback": "Tokens are encoded pieces of text; their boundaries vary with the tokenizer and language."
  },
  "exercise": {
    "prompt": "A chatbot gives a confident date without a source. What should you do before relying on it?",
    "hints": [
      "Consider what fluent wording tells you about evidence.",
      "Find an independent authoritative source."
    ],
    "solution": "Verify the date against a reliable original source. If it cannot be confirmed, report the uncertainty rather than presenting the answer as fact."
  },
  "sources": [
    {
      "label": "Google: introduction to large language models",
      "url": "https://developers.google.com/machine-learning/crash-course/llm"
    }
  ]
};

export default lesson;
