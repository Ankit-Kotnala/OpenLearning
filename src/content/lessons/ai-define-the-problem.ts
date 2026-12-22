import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-define-the-problem",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Choose the Right AI Problem",
  "duration": "18 min",
  "summary": "Turn a user need into a specific task and compare it with simpler alternatives.",
  "objectives": [
    "Describe a user, decision, input, and expected output",
    "Choose a baseline and a way to judge success"
  ],
  "prerequisite": "Know what a model and inference are.",
  "sections": [
    {
      "heading": "Start with a person and a decision",
      "body": [
        "Begin with the problem, not a model. Who is trying to do what, and what decision or action will this system support? A reading assistant might help a learner find an answer in a study note.",
        "Describe the boundary: the assistant can point to relevant material, but it should not make medical, legal, or other high-stakes decisions on the learner’s behalf."
      ]
    },
    {
      "heading": "Describe inputs and outputs",
      "body": [
        "Write down the available input, the desired output, and the information the system is allowed to use. For a study assistant, an input could be a question and a selected lesson; an output could be an answer with supporting passages.",
        "Identify what happens when the answer is missing. A useful system can say it does not know and point the learner to a person or source."
      ]
    },
    {
      "heading": "Compare alternatives",
      "body": [
        "A search box, simple rules, or a human-written FAQ may solve the task with less cost and fewer failure modes. Treat one of these as a baseline.",
        "Use a model only if testing shows that it improves the experience enough to justify added latency, cost, and review."
      ]
    },
    {
      "heading": "Define a measurable goal",
      "body": [
        "Choose representative cases and a quality measure before choosing a model. For example: how often do reviewers agree that an answer is supported by the selected note?",
        "Also track failure severity, accessibility, and user feedback. A high aggregate score alone does not justify automating a consequential decision."
      ]
    }
  ],
  "recap": [
    "Describe a user, decision, input, and expected output",
    "Choose a baseline and a way to judge success"
  ],
  "check": {
    "question": "What is a useful first step before selecting a model?",
    "options": [
      "Choose the largest model available",
      "Collect all personal data possible",
      "Define the user problem and success criteria"
    ],
    "answer": 2,
    "feedback": "A clear task, data boundary, and success criteria make it possible to compare a model with alternatives."
  },
  "exercise": {
    "prompt": "Frame an assistant that helps learners find a course deadline. Name its input, output, and a safe response when no deadline is present.",
    "hints": [
      "Who needs the answer?",
      "The source may not contain the requested fact."
    ],
    "solution": "Input: the learner’s question and an approved course page. Output: the deadline with a citation. If absent, say the page does not state one and suggest contacting the course owner."
  },
  "sources": [
    {
      "label": "NIST: AI risk management framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};

export default lesson;
