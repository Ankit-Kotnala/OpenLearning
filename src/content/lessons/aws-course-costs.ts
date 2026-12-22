import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-costs",
  "pathSlug": "aws-cloud-foundations",
  "title": "Plan Costs and Alerts",
  "duration": "20–30 min",
  "summary": "Identify billable components and the limits of budget notifications.",
  "objectives": [
    "Identify billable components and the limits of budget notifications.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "List cost drivers",
      "body": "Estimate storage, requests, transfer, DNS, logs, compute, backups, and other components relevant to the chosen architecture. Prices and free-tier eligibility vary by service, Region, usage, and account."
    },
    {
      "heading": "Use monitoring responsibly",
      "body": "AWS Budgets can track spending or usage and send configured notifications. Information can be delayed; an alert is not a guaranteed hard cap. Configure additional controls appropriate to the account and monitor actual billing."
    },
    {
      "heading": "Project connection",
      "body": "The project uses invented rates for arithmetic practice, not AWS prices. Before a real deployment, check current prices, credits, eligibility, excluded charges, and a cleanup plan."
    }
  ],
  "check": {
    "question": "Does a budget alert guarantee that charges cannot exceed the target?",
    "options": [
      "Yes, all resources stop instantly",
      "No; notifications can be delayed and are not a hard spending cap",
      "Yes, every service is free"
    ],
    "answer": 1,
    "feedback": "Budget notifications are monitoring tools, not a guaranteed real-time cap."
  },
  "exercise": {
    "prompt": "Name two costs a static site plan might overlook.",
    "hints": [
      "Consider domain and delivery.",
      "Consider logs and retained resources."
    ],
    "solution": "Domain registration or DNS, request and transfer charges, logging, and retained storage may need review."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
    }
  ]
};

export default lesson;
