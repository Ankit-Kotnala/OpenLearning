import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-dns-cdn",
  "pathSlug": "aws-cloud-foundations",
  "title": "Understand DNS and Caching",
  "duration": "20–30 min",
  "summary": "Trace name resolution and content delivery.",
  "objectives": [
    "Trace name resolution and content delivery.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Resolve the name",
      "body": "DNS provides records that direct clients toward a configured service. Domain registration and DNS hosting can be separate choices with their own ownership and charges."
    },
    {
      "heading": "Use an edge cache",
      "body": "A CDN may serve a cached asset or fetch it from the origin. Cache keys, headers, versioned filenames, and invalidation affect freshness."
    },
    {
      "heading": "Diagnose carefully",
      "body": "A stale page might be an old production deployment, a cache, or a browser asset. Check the deployed revision and response headers before changing DNS or invalidating caches."
    }
  ],
  "check": {
    "question": "What is a cache miss in a CDN?",
    "options": [
      "The domain is automatically deleted",
      "The requested content is not served from that cache entry and may be fetched from origin",
      "Every backend is unavailable"
    ],
    "answer": 1,
    "feedback": "A miss can cause the CDN to retrieve content from the origin according to its configuration."
  },
  "exercise": {
    "prompt": "A preview is new but production is old. What should you check first?",
    "hints": [
      "Are preview and production the same deployment?",
      "Which revision reached production?"
    ],
    "solution": "Check the production deployment and its revision, then investigate cache behavior if the correct version is deployed."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
    }
  ]
};

export default lesson;
