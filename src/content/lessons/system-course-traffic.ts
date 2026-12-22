import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-traffic",
  "pathSlug": "system-design-foundations",
  "title": "Estimate Traffic and Latency",
  "duration": "20–30 min",
  "summary": "Separate request rate, average latency, and concurrent work.",
  "objectives": [
    "Separate request rate, average latency, and concurrent work.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Use clear units",
      "body": "Throughput is a rate of completed work; latency is time per operation. Define the measurement boundary and window, including whether retries and queueing are counted."
    },
    {
      "heading": "Use averages carefully",
      "body": "For a stable system under suitable assumptions, Little’s Law relates average in-flight work to average throughput times average time in the same boundary. It does not calculate a peak or a percentile."
    },
    {
      "heading": "Project connection",
      "body": "At 100 requests per second and 0.2 seconds average time, the illustrative average is 20 in flight. Test bursts, failures, and tail latency separately."
    },
    {
      "heading": "A worked estimate",
      "body": [
        "Suppose the service completes 120 requests per second and the mean time inside the measured service boundary is 250 ms over a stable window. Convert 250 ms to 0.25 seconds: 120 × 0.25 gives 30 requests in flight on average under Little’s Law assumptions.",
        "The 30 is neither a maximum nor the number of servers required. A burst, a slow database, and queueing can produce much higher instantaneous work. Measure tail latency and burst behavior separately, and keep retry and timeout counts consistent with the boundary."
      ]
    }
  ],
  "check": {
    "question": "What is 100 requests per second multiplied by 0.2 seconds?",
    "options": [
      "20,000 requests per second",
      "A guaranteed maximum of 20",
      "20 average requests in flight under the stated assumptions"
    ],
    "answer": 2,
    "feedback": "The units cancel to requests; the result is an average under the stated conditions."
  },
  "exercise": {
    "prompt": "At 50 requests per second and 100 ms average time, what is the illustrative average?",
    "hints": [
      "Convert milliseconds to seconds.",
      "Multiply the rate by the average time."
    ],
    "solution": "100 ms is 0.1 seconds, so the illustrative average is 5 in flight."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
    }
  ]
};

export default lesson;
