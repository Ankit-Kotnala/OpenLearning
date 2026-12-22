import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-prompting-basics",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Writing Clear Prompts",
  "duration": "20 min",
  "summary": "Give an assistant a clear task, relevant context, output format, and boundaries.",
  "objectives": [
    "Write a prompt with a task, context, and output requirements",
    "Ask for uncertainty when the source is insufficient"
  ],
  "prerequisite": "Understand language models and their limitations.",
  "sections": [
    {
      "heading": "Specify the task",
      "body": [
        "State the intended audience and task in plain language. For a study note, ask for a short summary for a beginner, not simply “make it better”.",
        "Specify what success looks like: main points, a length limit, and whether the answer should quote or cite provided material."
      ]
    },
    {
      "heading": "Provide appropriate context",
      "body": [
        "Give the material the assistant is allowed to use and separate it clearly from the request. Avoid sending personal or confidential information without an appropriate reason and authorization.",
        "Instruct the assistant to say when the supplied material is insufficient. An instruction can reduce ambiguity, but it cannot guarantee compliance."
      ]
    },
    {
      "heading": "Give a format and an example",
      "body": [
        "Ask for headings, a list, or a small structured object when a consistent format helps. A short, accurate example can illustrate the expected style.",
        "Test the instruction with different inputs. A prompt that works once may fail on a longer note, an unclear question, or missing evidence."
      ]
    },
    {
      "heading": "Iterate using evidence",
      "body": [
        "Compare the response with the source and a checklist. Change one instruction at a time where practical, then re-run the same evaluation cases to check for regressions.",
        "Do not treat private reasoning requests or a persuasive explanation as proof that the result is correct; verify the actual answer."
      ]
    }
  ],
  "recap": [
    "Write a prompt with a task, context, and output requirements",
    "Ask for uncertainty when the source is insufficient"
  ],
  "check": {
    "question": "Which prompt makes the evidence boundary clearest?",
    "options": [
      "Invent missing facts to make the answer complete.",
      "Answer every question confidently without checking.",
      "Summarize the supplied note; if a claim is absent, say so."
    ],
    "answer": 2,
    "feedback": "A clear task and an explicit response for missing evidence help define the expected behavior."
  },
  "exercise": {
    "prompt": "Write a prompt to answer a learner’s question using only an approved course note. Include a missing-information response.",
    "hints": [
      "Name the source and the output.",
      "Make the uncertainty response explicit."
    ],
    "solution": "“Answer the learner’s question using the supplied course note. Cite the relevant passage. If the note does not contain the answer, say that it is not stated.” Then check the answer and citation."
  },
  "sources": [
    {
      "label": "Google: large language models",
      "url": "https://developers.google.com/machine-learning/crash-course/llm"
    },
    {
      "label": "NIST: generative AI profile",
      "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
    }
  ]
};

export default lesson;
