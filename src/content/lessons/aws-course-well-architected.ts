import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-well-architected",
  "pathSlug": "aws-cloud-foundations",
  "title": "Review Architecture Trade-Offs",
  "duration": "20–30 min",
  "summary": "Use the six Well-Architected pillars to ask better questions.",
  "objectives": [
    "Use the six Well-Architected pillars to ask better questions.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Use a framework",
      "body": "The pillars are operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability. They support a structured discussion, not a guarantee that a system cannot fail."
    },
    {
      "heading": "Record trade-offs",
      "body": "Extra redundancy can improve resilience while adding cost and complexity. Choose based on workload requirements, document assumptions, and revisit decisions as conditions change."
    },
    {
      "heading": "Project connection",
      "body": "For the educational site, name one risk and one improvement under each relevant pillar. The project is a written review rather than a live cloud deployment."
    }
  ],
  "check": {
    "question": "Which is a Well-Architected pillar?",
    "options": [
      "Unlimited free usage",
      "Reliability",
      "Automatic legal compliance"
    ],
    "answer": 1,
    "feedback": "Reliability is one of the six pillars."
  },
  "exercise": {
    "prompt": "Give an example of an architecture trade-off.",
    "hints": [
      "Consider resilience.",
      "Consider added cost and operations."
    ],
    "solution": "Multiple zones can reduce some single-zone risk but may add cost and operational complexity."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
    }
  ]
};

export default lesson;
