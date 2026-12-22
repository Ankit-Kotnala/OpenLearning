import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-iam",
  "pathSlug": "aws-cloud-foundations",
  "title": "Control Access With IAM",
  "duration": "20–30 min",
  "summary": "Describe identities, roles, policies, and least privilege.",
  "objectives": [
    "Describe identities, roles, policies, and least privilege.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Identify the actor",
      "body": "A user, application, or service needs an identity and appropriate permissions to perform actions. Use roles and temporary credentials where appropriate, and follow current AWS guidance for human and workload access."
    },
    {
      "heading": "Limit permissions",
      "body": "A policy describes allowed or denied actions on resources under conditions. Give only the access needed for the task, avoid sharing credentials, and protect privileged access. An overly broad permission can affect more than the intended project."
    },
    {
      "heading": "Project connection",
      "body": "List a content publisher and a read-only reviewer. Describe what each needs and what they should not be able to change. This is a paper exercise; do not create users or keys."
    }
  ],
  "check": {
    "question": "What does least privilege mean?",
    "options": [
      "Grant only the permissions needed for the task",
      "Grant administrator access to every user",
      "Put credentials in public JavaScript"
    ],
    "answer": 0,
    "feedback": "Least privilege narrows permissions to the required actions and resources."
  },
  "exercise": {
    "prompt": "A site publisher only needs to upload approved assets. What should its access reflect?",
    "hints": [
      "Identify the required actions and resources.",
      "Avoid unrelated administration."
    ],
    "solution": "Grant the minimum upload and related permissions needed for the approved asset location, then review and test them."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    }
  ]
};

export default lesson;
