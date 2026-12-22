import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-static-site",
  "pathSlug": "aws-cloud-foundations",
  "title": "Plan a Static Website",
  "duration": "20–30 min",
  "summary": "Trace a site from DNS through an edge service to an origin.",
  "objectives": [
    "Trace a site from DNS through an edge service to an origin.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Separate frontend and backend",
      "body": "Static HTML, CSS, and JavaScript are public to visitors. Account handling or private data may require a separate protected API; never put private credentials in browser-delivered code."
    },
    {
      "heading": "Plan delivery",
      "body": "DNS directs a domain to an endpoint. CloudFront can cache assets and retrieve them from an origin. A private S3 origin requires an explicit access design such as the currently documented origin access control approach."
    },
    {
      "heading": "Consider cost and recovery",
      "body": "Domain registration, DNS, storage, requests, transfer, and logs can have charges. Plan how to publish and restore a version, then verify production URLs after any authorized release."
    }
  ],
  "check": {
    "question": "Can a browser keep a private API credential secret in downloaded JavaScript?",
    "options": [
      "No; users can inspect delivered client code",
      "Yes, JavaScript is hidden from visitors",
      "Yes, CSS protects it"
    ],
    "answer": 0,
    "feedback": "Client-side files are public to the browser user; protect private operations server-side."
  },
  "exercise": {
    "prompt": "Why check a production URL after a successful preview?",
    "hints": [
      "A preview can be a separate deployment.",
      "Consider version and caching."
    ],
    "solution": "The preview may not be the production release. Verify which revision was deployed and check actual production responses."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"
    }
  ]
};

export default lesson;
