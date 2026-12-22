import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-databases",
  "pathSlug": "aws-cloud-foundations",
  "title": "Choose a Database",
  "duration": "20–30 min",
  "summary": "Compare relational and key-value access patterns.",
  "objectives": [
    "Compare relational and key-value access patterns.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Describe the data",
      "body": "Write down relationships, queries, consistency, expected reads and writes, and recovery needs. Avoid choosing a database by name before understanding how the application will use it."
    },
    {
      "heading": "Compare models",
      "body": "Relational systems support tables and SQL; RDS manages portions of operating supported engines. DynamoDB supports key-value and document models where keys and access patterns need deliberate design."
    },
    {
      "heading": "Project connection",
      "body": "A static frontend may use a separate API and database for private account data. Identify access controls, backups, monitoring, and costs; the local course project does not create a database."
    }
  ],
  "check": {
    "question": "What should guide a database choice?",
    "options": [
      "Only the product logo",
      "The data model, access patterns, and operational needs",
      "A promise that all queries are identical"
    ],
    "answer": 1,
    "feedback": "Use workload requirements to compare database models."
  },
  "exercise": {
    "prompt": "Why does a managed database still need a restore plan?",
    "hints": [
      "A backup must be usable.",
      "The application has dependencies beyond the database."
    ],
    "solution": "The customer must define and test recovery, including data validity and application dependencies."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database-services.html"
    }
  ]
};

export default lesson;
