import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-project",
  "pathSlug": "aws-cloud-foundations",
  "title": "Review a Cloud Architecture",
  "duration": "20–30 min",
  "summary": "Create an offline site architecture and illustrative cost worksheet.",
  "objectives": [
    "Create an offline site architecture and illustrative cost worksheet.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Write the requirements",
      "body": "Describe a synthetic educational site, its users, availability needs, data boundaries, and whether it needs a separate API or custom domain."
    },
    {
      "heading": "Review the design",
      "body": "Draw DNS, delivery, origin, publishing access, monitoring, and recovery. Identify who owns each decision and how a deployment is verified. Keep credentials and personal data out of the document."
    },
    {
      "heading": "Estimate and explain",
      "body": "Use the supplied example worksheet or calculate manually. Its rates are invented and do not represent AWS prices. Before any real deployment, check current service pricing, account eligibility, credits, taxes, transfer, and cleanup."
    }
  ],
  "check": {
    "question": "What does the project’s sample cost total represent?",
    "options": [
      "A guaranteed current AWS price",
      "A hard spending cap",
      "Arithmetic using invented assumptions, not an AWS bill"
    ],
    "answer": 2,
    "feedback": "The sample illustrates calculation only; real costs depend on current rates and usage."
  },
  "exercise": {
    "prompt": "What belongs in an architecture review besides a diagram?",
    "hints": [
      "Consider security, recovery, and cost.",
      "Who owns the decisions?"
    ],
    "solution": "Include requirements, access boundaries, failure and recovery plans, assumptions, costs, cleanup, and responsible owners."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
    }
  ]
};

export default lesson;
