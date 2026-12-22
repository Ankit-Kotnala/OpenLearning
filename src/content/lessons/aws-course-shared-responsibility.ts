import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-shared-responsibility",
  "pathSlug": "aws-cloud-foundations",
  "title": "Understand Shared Responsibility",
  "duration": "20–30 min",
  "summary": "Separate AWS infrastructure responsibilities from customer configuration.",
  "objectives": [
    "Separate AWS infrastructure responsibilities from customer configuration.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Security has multiple owners",
      "body": "AWS operates the underlying cloud infrastructure. Customers remain responsible for their data, identities, access choices, application configuration, and other tasks that depend on the chosen service."
    },
    {
      "heading": "Compare services",
      "body": "Managing a virtual machine usually involves more operating-system responsibility than using a managed service. Managed does not mean that the customer can ignore permissions, data protection, recovery, or configuration."
    },
    {
      "heading": "Project connection",
      "body": "For each component in the site diagram, list the provider’s role and the customer’s configuration and review tasks. Verify details against the current service documentation."
    }
  ],
  "check": {
    "question": "Does a managed service remove the need to configure permissions?",
    "options": [
      "Yes, all data becomes public",
      "Yes, every customer has identical responsibilities",
      "No; customers still configure relevant access controls"
    ],
    "answer": 2,
    "feedback": "Managed services do not remove customer responsibility for access and data."
  },
  "exercise": {
    "prompt": "Who should review who can publish site content?",
    "hints": [
      "Publishing permissions are a customer configuration.",
      "Think about least privilege."
    ],
    "solution": "The customer should define and review the authorized publishing identities and permissions."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    }
  ]
};

export default lesson;
