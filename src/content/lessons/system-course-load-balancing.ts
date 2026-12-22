import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-load-balancing",
  "pathSlug": "system-design-foundations",
  "title": "Distribute Requests",
  "duration": "20–30 min",
  "summary": "Compare load balancing and scaling while locating shared state.",
  "objectives": [
    "Compare load balancing and scaling while locating shared state.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Separate responsibilities",
      "body": "A load balancer directs traffic to configured targets. Scaling changes available capacity. More instances do not automatically remove a database bottleneck or ensure healthy dependencies."
    },
    {
      "heading": "Plan state and health",
      "body": "A stateless service does not depend on request-specific session state stored only in one instance. Define readiness, graceful shutdown, and what happens when a target fails."
    },
    {
      "heading": "Project connection",
      "body": "Trace the reading-list request when one application instance is unavailable. Identify shared dependencies and a clear user-facing fallback."
    },
    {
      "heading": "When one instance leaves",
      "body": [
        "Imagine two application instances behind a load balancer. When one becomes unhealthy, the other may serve new requests only if it has enough capacity and the shared database is healthy. A health check that tests only the process may miss an unavailable dependency.",
        "During a deployment, stop sending new work to a draining instance, allow bounded time for in-flight work, and verify the behavior of long requests. Test both instance failure and shared-database failure; adding application instances does not isolate the latter."
      ]
    }
  ],
  "check": {
    "question": "Does a load balancer automatically create healthy application capacity?",
    "options": [
      "No; health and capacity need separate design",
      "Yes, every target becomes healthy",
      "Yes, all databases become redundant"
    ],
    "answer": 0,
    "feedback": "Distribution and scaling are related but distinct."
  },
  "exercise": {
    "prompt": "Why can local-only session state complicate scaling?",
    "hints": [
      "A later request may reach another instance.",
      "The original instance can fail."
    ],
    "solution": "The session may be unavailable on another target or after failure; choose and test a deliberate session strategy."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/load-balancing-frontend/"
    }
  ]
};

export default lesson;
