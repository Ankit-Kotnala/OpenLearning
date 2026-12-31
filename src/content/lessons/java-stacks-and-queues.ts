import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-stacks-and-queues",
  pathSlug: "java-programming-foundations",
  title: "Stacks, Queues and Deques",
  summary:
    "Use a deque to serve requests fairly, undo the latest change and explore a tree without recursion.",
  duration: "35 min",
  prerequisite: "You can work with a generic collection and follow a loop.",
  objectives: [
    "Contrast FIFO and LIFO",
    "Handle an empty deque",
    "Replace recursive work with an explicit stack",
  ],
  sections: [
    {
      heading: "Choose which request goes next",
      notes: [
        {
          type: "bullets",
          items: [
            "For arrivals in order, add with `addLast` and remove with `removeFirst`. This is first in, first out, abbreviated FIFO.",
            "For undo history, use `push` and `pop` at the front. This is last in, first out, or LIFO.",
            "`ArrayDeque` grows as needed. Most end operations take amortized constant time. A list that shifts every item on each removal from the front can become costly.",
          ],
        },
      ],
      body: [
        "A queue serves the earliest waiting request first. A stack takes the most recent addition first. A double-ended queue can support either rule because it lets you choose where to add and remove. The ends you use determine the behavior.",
      ],
    },
    {
      heading: "Separate the waiting line from the history",
      code: {
        language: "java",
        label: "Waiting.java",
        source:
          'import java.util.*;\n\npublic class Waiting {\n    public static void main(String[] args) throws Exception {\n        Deque<String> waiting = new ArrayDeque<>();\n        Deque<String> served = new ArrayDeque<>();\n        waiting.addLast("Ada");\n        waiting.addLast("Bo");\n        while (!waiting.isEmpty()) {\n            String next = waiting.removeFirst();\n            System.out.println(next);\n            served.push(next);\n        }\n        System.out.println(served.pop());\n        System.out.println(served.peek());\n    }\n}',
        output: "Ada\nBo\nBo\nAda",
      },
      body: [
        "Each arrival joins the back. Each served name is pushed onto a history stack. Trace both structures before undoing one step. The same reader can occupy a different position depending on the question being answered.",
      ],
    },
    {
      heading: "Choose the behavior on empty input",
      notes: [
        {
          type: "steps",
          items: [
            "Try `peekFirst` on an empty deque. It returns null without changing the deque.",
            "Add one value. Peek twice and compare with polling twice. ArrayDeque prohibits null elements, so the absence signal is unambiguous.",
            "If two threads share the queue, a separate check and removal can race. This example has a single owner.",
          ],
        },
      ],
      body: [
        "A missing item can be routine or it can violate a promise. For a work queue that can run dry, pollFirst gives the caller a signal to stop. When a previous check promises work exists, removeFirst makes an unexpected empty queue visible as a NoSuchElementException.",
      ],
    },
    {
      heading: "Replace recursive calls with pending work",
      code: {
        language: "java",
        label: "Tree.java",
        source:
          'import java.util.*;\n\npublic class Tree {\n    public static void main(String[] args) throws Exception {\n        var pending = new ArrayDeque<String>();\n        pending.push("A");\n        while (!pending.isEmpty()) {\n            String node = pending.pop();\n            System.out.println(node);\n            if (node.equals("A")) {\n                pending.push("C");\n                pending.push("B");\n            }\n            if (node.equals("B")) pending.push("D");\n        }\n    }\n}',
        output: "A\nB\nD\nC",
      },
      body: [
        "Suppose A has children B and C, and B has child D. A queue visits by distance from A. A stack explores one branch before returning to pending siblings.",
        "When using push, insert children in reverse order if you want the leftmost child first. For general graphs, record visited nodes so a cycle cannot keep adding work.",
      ],
    },
  ],
  check: {
    question: "After adding A then B at the back of a deque, which call retrieves B first?",
    answer: 0,
    options: ["removeLast()", "removeFirst()", "peekFirst()"],
    feedback: "The most recent addition is at the back. Removing from that end treats the deque as a stack.",
  },
  exercise: {
    format: "local",
    prompt: "Visit the same tree by distance from A. Print one node per line. Verify that D appears after C.",
    hints: [
      "Append children at the back in their natural order.",
      "Remove from the front until no work remains.",
    ],
    solution:
      'import java.util.*;\n\npublic class Practice {\n    public static void main(String[] args) throws Exception {\n        Deque<String> queue = new ArrayDeque<>();\n        queue.addLast("A");\n        while (!queue.isEmpty()) {\n            String node = queue.removeFirst();\n            System.out.println(node);\n            if (node.equals("A")) {\n                queue.addLast("B");\n                queue.addLast("C");\n            }\n            if (node.equals("B")) queue.addLast("D");\n        }\n    }\n}',
    output: "A\nB\nC\nD",
    explanation:
      "C was already waiting when B added D. The queue preserves that earlier arrival. A stack would take D first.",
  },
  recap: [
    "Choose the end of the deque according to the rule for the next item.",
    "Peek observes, poll removes and can report absence.",
    "Save unfinished work explicitly when traversing nested data.",
  ],
  sources: [
    {
      label: "Further reading",
      url: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Deque.html",
    },
  ],
};

export default lesson;
