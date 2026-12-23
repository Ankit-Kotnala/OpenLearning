import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-lambda-functions",
  pathSlug: "python-and-data-foundations",
  title: "Lambda Functions",
  duration: "20 min",
  summary: "Use a short anonymous function when a small operation needs to be passed as a value.",
  objectives: [
    "Read and write a lambda expression",
    "Pass a function to a sorting or filtering operation",
    "Choose a named def when an operation needs more explanation",
  ],
  prerequisite: "Understand function calls, parameters, return values, and lists.",
  sections: [
    {
      heading: "A function can be a value",
      body: [
        "In Python, functions are objects. You can assign a function to a name, pass it to another function, or return it from a function. A lambda expression creates a small function without giving it a def-style name.",
        "The pattern is lambda parameters: expression. Calling the result supplies values for those parameters. The expression is evaluated and its value is returned automatically; lambda has no return statement or indented body.",
      ],
      code: {
        language: "python",
        label: "Create and call a lambda",
        source: "double = lambda number: number * 2\nprint(double(6))  # 12\n\n# The same function written with def:\ndef double_named(number):\n    return number * 2",
      },
    },
    {
      heading: "Give a short rule to another function",
      body: [
        "A common use is a key function. sorted() and list.sort() can call a function for each item and order items by the returned key. A lambda is convenient when the key rule is brief and clear where it is used.",
        "The original records stay intact. The key controls ordering, and Python's sort is stable: records with equal keys keep their original relative order. Add a secondary key when you need a defined tie-breaker.",
      ],
      code: {
        language: "python",
        label: "Sort records by a chosen field",
        source: 'sessions = [("Mina", 25), ("Arun", 40), ("Leah", 25)]\nby_minutes = sorted(sessions, key=lambda session: session[1])\nprint(by_minutes)\n# [("Mina", 25), ("Leah", 25), ("Arun", 40)]',
        output: "[('Mina', 25), ('Leah', 25), ('Arun', 40)]",
      },
    },
    {
      heading: "Use lambdas where a function is expected",
      body: [
        "Functions such as sorted() accept a callable argument. In the example, key=lambda session: session[1] means “call this small function for each session and use its second item as the sort key.” The lambda is not called just once; the receiving operation controls when it is called.",
        "A lambda can also close over a value from an enclosing scope, just like a nested def. Keep captured values and the lifetime of the returned function in mind when building callbacks or delayed work.",
      ],
    },
    {
      heading: "Know the limits",
      body: [
        "A lambda body is limited to one expression. It cannot contain ordinary statements such as assignment, a loop, or a multi-step try block. A conditional expression is still one expression, but nesting several of them often makes code hard to read.",
        "Use def when the operation needs multiple steps, validation, a docstring, a useful name in a traceback, or separate tests. Lambdas are a compact tool, not a requirement for functional-style code; a named function works wherever a callable is accepted.",
      ],
      notes: [{ type: "tip", title: "Readability check", text: "If a lambda needs a comment to explain its expression, give the operation a descriptive name with def." }],
    },
    {
      heading: "Watch for late-bound loop variables",
      body: [
        "A function that closes over a loop variable looks up that name when the function is called. If you create several lambdas in a loop and call them later, they can all see the final loop value. This surprises people who expect each lambda to store a snapshot.",
        "If a callback must remember the current value, bind it when creating the function, or use a small factory function. Choose the clearest option for the callback's lifetime and test the callbacks after the loop has finished.",
      ],
      code: {
        language: "python",
        label: "Bind each callback's value",
        source: "callbacks = [lambda value=value: value for value in range(3)]\nprint([callback() for callback in callbacks])  # [0, 1, 2]",
        output: "[0, 1, 2]",
      },
    },
  ],
  recap: [
    "lambda parameters: expression creates a callable that returns the expression's value.",
    "Use lambdas for short, local rules such as sort keys; use def for named or multi-step behavior.",
    "A closure looks up captured names when called unless a value is bound deliberately.",
  ],
  check: {
    question: "What can appear in the body of a Python lambda?",
    options: ["One expression", "Any number of statements", "Only a print call", "A loop but no expression"],
    answer: 0,
    feedback: "A lambda body is a single expression. Its value is returned automatically.",
  },
  exercise: {
    prompt: "Sort the pairs [(\"book\", 8), (\"map\", 3), (\"story\", 5)] by their number using a lambda key. Keep the original list unchanged.",
    hints: ["Use sorted() to create a new list.", "The number is at index 1 in each pair, so return that item from the key function."],
    solution: 'pairs = [("book", 8), ("map", 3), ("story", 5)]\nordered = sorted(pairs, key=lambda pair: pair[1])\nprint(ordered)\nprint(pairs)  # the source list is unchanged',
  },
  sources: [
    { label: "Python Tutorial: lambda expressions", url: "https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions" },
    { label: "Python Tutorial: sorting techniques", url: "https://docs.python.org/3/howto/sorting.html" },
  ],
};

export default lesson;
