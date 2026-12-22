import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-transformers-and-attention",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Transformers and Attention",
  "duration": "22 min",
  "summary": "Develop a practical picture of attention and transformer model families.",
  "objectives": [
    "Describe attention as a way to combine context",
    "Distinguish encoder, decoder, and encoder-decoder patterns"
  ],
  "prerequisite": "Understand tokens, neural networks, and embeddings.",
  "sections": [
    {
      "heading": "Why context matters",
      "body": [
        "A word or token can have different meanings in different contexts. Transformer models use attention mechanisms to combine information from token representations in context.",
        "At a high level, attention computes weighted combinations of values based on relationships between queries and keys. The weights are learned through training; an attention weight alone is not a complete explanation of a model’s decision."
      ]
    },
    {
      "heading": "Position and layers",
      "body": [
        "Transformers process representations through layers and use information about position or order. Each layer transforms representations, allowing later computations to use contextual information.",
        "Architectures and training objectives differ, and some models can process more than text. More layers or parameters alone do not guarantee suitability or correctness."
      ]
    },
    {
      "heading": "Common architectural patterns",
      "body": [
        "Encoder-style models are commonly used to create contextual representations. Decoder-style language models generate tokens using preceding context. Encoder-decoder models can map an input sequence to an output sequence.",
        "These are broad patterns, not rigid claims about every model or task. Actual model capabilities depend on its architecture, training, and interface."
      ]
    },
    {
      "heading": "Implications for an application",
      "body": [
        "A context limit bounds how much information can be supplied at once. Attention and generated text do not verify that an output is supported or up to date.",
        "Ground factual tasks in appropriate evidence, test the complete system, and apply authorization and privacy controls outside the model."
      ]
    }
  ],
  "recap": [
    "Describe attention as a way to combine context",
    "Distinguish encoder, decoder, and encoder-decoder patterns"
  ],
  "check": {
    "question": "What is a useful high-level description of attention?",
    "options": [
      "A mechanism for combining information from context using learned relationships",
      "A guarantee that the model’s answer is true",
      "A permanent record of every user conversation"
    ],
    "answer": 0,
    "feedback": "Attention combines contextual information; correctness still requires evaluation and evidence."
  },
  "exercise": {
    "prompt": "A generated answer cites a passage but misstates its meaning. Did attention or a citation prove the answer?",
    "hints": [
      "Look at the actual cited passage.",
      "A model mechanism is not an evidence check."
    ],
    "solution": "No. Compare the specific claim with the passage, correct or abstain if unsupported, and investigate retrieval and generation separately."
  },
  "sources": [
    {
      "label": "Hugging Face: how transformers work",
      "url": "https://huggingface.co/learn/llm-course/chapter1/4"
    },
    {
      "label": "Hugging Face: transformer architectures",
      "url": "https://huggingface.co/learn/llm-course/chapter1/6"
    }
  ]
};

export default lesson;
