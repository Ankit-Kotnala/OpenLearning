import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-recursion",
  pathSlug: "python-and-data-foundations",
  title: "Recursion",
  duration: "25 min",
  summary: "Solve a problem by reducing it to a smaller version and combine the result as calls return.",
  objectives: [
    "Identify the base case and recursive case",
    "Trace how recursive calls build a call stack and return values",
    "Choose an iterative solution when recursion is unclear or too deep",
  ],
  prerequisite: "Understand functions, conditions, return values, and lists.",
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
        source: "def sum_to(n):\n    if not isinstance(n, int) or isinstance(n, bool):\n        raise TypeError(\"n must be an integer\")\n    if n < 0:\n        raise ValueError(\"n must be non-negative\")\n    if n == 0:              # base case\n        return 0\n    return n + sum_to(n - 1)  # smaller problem\n\nprint(sum_to(4))  # 10",
        output: "10",
      },
    },
    {
      heading: "Trace the calls before running the code",
      body: [
        "For sum_to(3), the calls are sum_to(3), sum_to(2), sum_to(1), and sum_to(0). Each call has its own local value of n. sum_to(0) returns 0; then earlier calls finish in reverse order: 1 + 0, 2 + 1, and 3 + 3.",
        "A call stack stores the work that must resume after a nested call returns. A short call trace is often the fastest way to find a missing base case, a step that fails to make progress, or a value combined in the wrong order.",
      ],
    },
    {
      heading: "Make the progress rule explicit",
      body: [
        "Before writing a recursive function, state what makes the input smaller and what result the base case should return. For a list, a recursive step might process the first item and call the function with the remaining list. For a tree, it might visit a node and recurse into its children.",
        "State the input contract too: this example expects a non-negative integer. It rejects booleans and other types before checking the range, because bool is a subclass of int in Python. Whether invalid input should raise an exception or be handled by the caller is a design decision; make that behavior clear and test it.",
      ],
      code: {
        language: "python",
        label: "Recursive list total",
        source: "def total(values):\n    if not values:          # an empty list is the base case\n        return 0\n    return values[0] + total(values[1:])\n\nprint(total([4, 2, 7]))  # 13",
        output: "13",
      },
    },
    {
      heading: "Compare recursion with a loop",
      body: [
        "Some problems are naturally recursive, especially when the data already has nested structure. Many simple counting, summing, and searching tasks are easier to read with a loop. An iterative loop does not create a new Python function call for every item.",
        "The list example uses values[1:] to make the remaining list clear, but each slice creates another list. That teaching version copies many elements across its calls; passing an index avoids those copies, though it still creates one call frame per item. Python does not optimize a tail-recursive call into a loop. Deep recursion can hit the interpreter's recursion limit, so prefer an explicit loop or stack when input can be large.",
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
    options: ["A base case and a step that moves toward it", "A print statement", "A variable with the same name", "A larger input on every call"],
    answer: 0,
    feedback: "The base case ends the chain, and each recursive call must reduce the remaining work until it reaches that case.",
  },
  exercise: {
    prompt: "Write a recursive function that returns the number of items in a list without calling len(). Include the empty-list base case.",
    hints: ["The empty list contains zero items.", "For a non-empty list, count one item and recurse on the rest."],
    solution: "def count_items(values):\n    if not values:\n        return 0\n    return 1 + count_items(values[1:])\n\nprint(count_items([\"a\", \"b\", \"c\"]))  # 3",
  },
  sources: [
    { label: "Python Tutorial: control flow and function calls", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    { label: "Python FAQ: programming", url: "https://docs.python.org/3/faq/programming.html" },
  ],
};

export default lesson;
