import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-recursion",
  pathSlug: "python-and-data-foundations",
  title: "Recursion",
  duration: "35 min",
  summary: "Solve a problem by reducing it to a smaller version and combine the result as calls return.",
  objectives: [
    "Prove that recursive calls reach a base case",
    "Trace the stack for nested data",
    "Replace recursion with an explicit stack",
  ],
  prerequisite: "You can write functions with early returns, loops and lists.",
  sections: [
    {
      heading: "A function can call itself",
      body: [
        "Recursion is a way to describe repeated work. A function solves one case directly, then calls itself with a smaller or simpler input. When that smaller call finishes, its result returns to the earlier call.",
        "Every sound recursive definition needs a base case that can finish without another recursive call and a recursive case that moves toward that base case. If the input does not get simpler, calls may continue until Python raises RecursionError.",
      ],
      code: {
        language: "python",
        label: "Sum the integers from zero to n",
        source:
          'def sum_to(n):\n    if not isinstance(n, int) or isinstance(n, bool):\n        raise TypeError("n must be an integer")\n    if n < 0:\n        raise ValueError("n must be non-negative")\n    if n == 0:              # base case\n        return 0\n    return n + sum_to(n - 1)  # smaller problem\n\nprint(sum_to(4))  # 10',
        output: "10",
      },
    },
    {
      heading: "Trace the calls before running the code",
      body: [
        "A call stack stores the work that must resume after a nested call returns. Each call has its own local value of n. Try tracing sum_to(3) in two directions.",
      ],
      notes: [
        {
          type: "steps",
          items: [
            "Follow the calls down from `sum_to(3)` to `sum_to(2)`, `sum_to(1)` and `sum_to(0)`. Each pending call still has an addition to do.",
            "At the base case, return `0` without calling the function again.",
            "Work back up in reverse order. First `1 + 0` gives 1, then `2 + 1` gives 3, and finally `3 + 3` gives 6.",
            "If the trace goes wrong, inspect the stopping case, the size of each new input and the order in which results are combined.",
          ],
        },
      ],
    },
    {
      heading: "Make the progress rule explicit",
      body: [
        "Before writing a recursive function, state the input contract, the base case and what gets smaller. Decide how callers should handle invalid input and test that decision.",
      ],
      code: {
        language: "python",
        label: "Recursive list total",
        source:
          "def total(values):\n    if not values:          # an empty list is the base case\n        return 0\n    return values[0] + total(values[1:])\n\nprint(total([4, 2, 7]))  # 13",
        output: "13",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "In the earlier `sum_to` example, require a nonnegative integer. Check the type before the range. Explicitly reject booleans because `bool` is a subclass of `int`.",
            "In `total` below, an empty list contributes zero. Otherwise, add the first number to the total of the remaining list. Each call drops one item.",
            "For a finite tree, move from a node to its smaller subtrees. A leaf has no children to visit.",
          ],
        },
      ],
    },
    {
      heading: "Compare recursion with a loop",
      body: [
        "Some problems are naturally recursive, especially when the data already has nested structure. Many simple counting, summing, and searching tasks are easier to read with a loop. An iterative loop does not create a new Python function call for every item.",
      ],
      notes: [
        {
          type: "bullets",
          items: [
            "`values[1:]` makes the shrinking problem easy to see. Each slice allocates another list and copies references to its elements.",
            "Passing an index avoids those copies. It still creates one call frame per item.",
            "Python doesn’t turn a tail-recursive call into a loop. For large inputs, use a loop or an explicit stack to avoid hitting the recursion limit.",
          ],
        },
      ],
    },
    {
      heading: "Calculate the cost of each call",
      body: [
        "For a list of four items the first slice copies three references. The next copies two, then one, then zero. Over n calls the sum is n(n − 1)/2. Doubling a long input therefore roughly quadruples the copying work. Passing the same list with a changing position avoids that cost.",
        "The position reaches the length after one call per element, so the total number of calls still grows linearly. Use sum for the ordinary flat case. The payoff for recursion is clearer when each node can contain several smaller nodes.",
      ],
      code: {
        language: "python",
        label: "Advance an index without slicing",
        source:
          "def total(values, index=0):\n    if index == len(values):\n        return 0\n    return values[index] + total(values, index + 1)\n\nprint(total([4, 2, 7]))\nprint(total([]))",
        output: "13\n0",
      },
    },
    {
      heading: "Process a tree without recursive calls",
      body: [
        "Imagine each folder contains numbers or more folders. Keep pending nodes in a list. The order of visits leaves the integer sum unchanged. Like the recursive version, this assumes finite nesting without cycles. A list containing itself needs a separate cycle policy.",
      ],
      code: {
        language: "python",
        label: "Use a list as a stack",
        source:
          "pending = [[2, [3, 4], []]]\nresult = 0\nwhile pending:\n    node = pending.pop()\n    if isinstance(node, list):\n        pending.extend(node)\n    else:\n        result += node\nprint(result)",
        output: "9",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Use `pop()` to take the most recently added node. If it’s a list, add its children to the stack.",
            "After expanding the outer list, pop the empty folder first. It contributes no children.",
            "Expand `[3, 4]`. Add the numbers as they come off the stack, first 4, then 3, then 2. The stack is now empty and the total is 9.",
          ],
        },
      ],
    },
    {
      heading: "Test the base and boundary cases",
      body: [
        "Test the smallest valid input, a typical input, and invalid input if the function promises to reject it. For sum_to, check zero, one, a larger number, and a negative value. For list recursion, check an empty list and a one-item list as well as several items.",
        "For larger inputs, compare a recursive solution with an iterative reference on small generated examples. Keep the test independent enough that both versions are unlikely to repeat the same mistake.",
      ],
    },
  ],
  recap: [
    "A recursive function needs a finishing base case and a recursive step that makes progress toward it.",
    "Calls wait on the stack and return in reverse order; trace a small example to see the order.",
    "Prefer a loop or explicit stack when recursion adds no clarity or input depth can be large.",
  ],
  check: {
    question: "What keeps a recursive function from calling itself forever?",
    options: [
      "A base case and a step that moves toward it",
      "A print statement",
      "A variable with the same name",
      "A larger input on every call",
    ],
    answer: 0,
    feedback:
      "The base case ends the chain, and each recursive call must reduce the remaining work until it reaches that case.",
  },
  exercise: {
    prompt:
      "Write nested_total(node) recursively for a finite tree of lists and integers. An empty list contributes zero. Try [2, [3, 4], []], [] and 7 and compare with the explicit stack.",
    hints: [
      "A single integer already has its answer.",
      "For each child recurse, then add the returned value to the subtotal for that list.",
    ],
    format: "code",
    solution:
      "def nested_total(node):\n    if isinstance(node, int):\n        return node\n    subtotal = 0\n    for child in node:\n        subtotal += nested_total(child)\n    return subtotal\n\nfor sample in [[2, [3, 4], []], [], 7]:\n    print(nested_total(sample))",
    output: "9\n0\n7",
    explanation:
      "Each call owns a separate subtotal. The nested pair returns 7 to the outer frame, which adds it to 2. An empty loop returns its initial zero. Each child in a finite tree has fewer nodes than the parent.",
  },
  sources: [
    {
      label: "Python Tutorial: control flow and function calls",
      url: "https://docs.python.org/3/tutorial/controlflow.html",
    },
    { label: "Python FAQ: programming", url: "https://docs.python.org/3/faq/programming.html" },
  ],
};

export default lesson;
