import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-networking",
  "pathSlug": "aws-cloud-foundations",
  "title": "Trace a VPC Request",
  "duration": "20–30 min",
  "summary": "Explain subnets, routing, and network controls.",
  "objectives": [
    "Explain subnets, routing, and network controls.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Map the network",
      "body": "A VPC is a virtual network in a Region. A subnet belongs to one Availability Zone. Route tables direct traffic for destinations; diagrams should show both the request and return path."
    },
    {
      "heading": "Layer controls",
      "body": "Security groups are stateful for supported resources; network ACLs are stateless subnet controls. Neither replaces application authentication. A route to an internet gateway alone does not guarantee a resource is publicly reachable."
    },
    {
      "heading": "Project connection",
      "body": "For each connection, identify the route, permitted traffic, resource address, and identity or application check. NAT gateways and other networking components can incur charges."
    }
  ],
  "check": {
    "question": "Which control is stateful?",
    "options": [
      "A network ACL",
      "A DNS record",
      "A security group"
    ],
    "answer": 2,
    "feedback": "Security groups are stateful; network ACLs are stateless."
  },
  "exercise": {
    "prompt": "Why does a public route alone not prove internet reachability?",
    "hints": [
      "Consider addressing.",
      "Consider security and application controls."
    ],
    "solution": "The resource also needs appropriate addressing, security rules, and application behavior."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
    }
  ]
};

export default lesson;
