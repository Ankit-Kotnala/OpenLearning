import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-checking-answers",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Checking AI Answers",
  "duration": "18 min",
  "summary": "Check claims and citations against evidence instead of relying on confidence.",
  "objectives": [
    "Separate a claim from its supporting evidence",
    "Describe when to correct, abstain, or escalate"
  ],
  "prerequisite": "Practice writing a clear prompt.",
  "sections": [
    {
      "heading": "Extract the claims",
      "body": [
        "Break a response into checkable claims. A summary can contain several accurate statements and one invented date; assess the individual claims, not just the overall tone.",
        "For calculations, independently recompute the result. For factual statements, consult a reliable primary or otherwise appropriate source."
      ]
    },
    {
      "heading": "Check the cited material",
      "body": [
        "Open the cited source and locate the relevant passage. A real link, page title, or quotation alone does not establish that the source supports the answer.",
        "Check whether the source is current for the task and whether it is the right authority. Record the date and limitations when they matter."
      ]
    },
    {
      "heading": "Handle missing or conflicting evidence",
      "body": [
        "If an answer is not supported, correct it or say that the evidence is insufficient. When sources conflict, show the conflict and ask an appropriate person to review it.",
        "For consequential decisions, use a qualified human and the established decision process rather than treating a generated answer as the final authority."
      ]
    },
    {
      "heading": "Make checking repeatable",
      "body": [
        "Create a short review checklist: source present, claim supported, calculation checked, and uncertainty communicated. Use the same checklist on a representative set of cases.",
        "Keep examples of errors to improve prompts, retrieval, or the product design; do not expose people’s private information in the process."
      ]
    }
  ],
  "recap": [
    "Separate a claim from its supporting evidence",
    "Describe when to correct, abstain, or escalate"
  ],
  "check": {
    "question": "A generated answer contains a link. What should you check?",
    "options": [
      "Only whether the link has a recognizable domain name",
      "Whether the answer sounds confident",
      "Whether the linked source actually supports the claim"
    ],
    "answer": 2,
    "feedback": "A citation is useful only when the source is appropriate and the cited material supports the claim."
  },
  "exercise": {
    "prompt": "A summary says a course starts on Monday, but the supplied page gives no start day. What should the assistant say?",
    "hints": [
      "Compare the claim with the actual page.",
      "An absent fact should not be guessed."
    ],
    "solution": "The page does not state a start day. Remove the unsupported claim, say the information is unavailable, and direct the learner to the course owner."
  },
  "sources": [
    {
      "label": "NIST: generative AI profile",
      "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
    }
  ]
};

export default lesson;
