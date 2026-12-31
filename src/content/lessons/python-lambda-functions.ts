import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-lambda-functions",
  pathSlug: "python-and-data-foundations",
  title: "Lambda Functions",
  duration: "30 min",
  summary: "Use a short anonymous function when a small operation needs to be passed as a value.",
  objectives: [
    "Pass a callable without invoking it",
    "Write a short sorting or filtering rule",
    "Predict which value a callback sees after a loop",
  ],
  prerequisite: "You can define a function, build a list comprehension and index a tuple.",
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
        source:
          "double = lambda number: number * 2\nprint(double(6))  # 12\n\n# The same function written with def:\ndef double_named(number):\n    return number * 2",
        output: "12",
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
        source:
          'sessions = [("Mina", 25), ("Arun", 40), ("Leah", 25)]\nby_minutes = sorted(sessions, key=lambda session: session[1])\nprint(by_minutes)\n# [("Mina", 25), ("Leah", 25), ("Arun", 40)]',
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
      heading: "Pass a function or pass its answer",
      body: [
        "A sort computes one key per item. Compare three ways to supply the key and predict where a blank string would land.",
      ],
      code: {
        language: "python",
        label: "Compare two keys",
        source:
          'names = [" Ada ", "Jo", "Sol"]\nprint(sorted(names, key=len))\nprint(sorted(names, key=lambda s: len(s.strip())))',
        output: "['Jo', 'Sol', ' Ada ']\n['Jo', ' Ada ', 'Sol']",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "`key=len` passes a function. The sort calls it on each string, including any spaces.",
            "`key=len(names)` computes an integer immediately. Trying to call that integer during the sort raises `TypeError`.",
            "`key=lambda s: len(s.strip())` ignores surrounding spaces when measuring length. The result still contains the original strings, spaces included.",
          ],
        },
      ],
    },
    {
      heading: "Compare two ways to filter and transform",
      body: [
        "Both filter and map produce results on demand. Follow one input all the way through the example.",
      ],
      code: {
        language: "python",
        label: "Two equivalent transformations",
        source:
          "values = [-2, 0, 3]\nkept = filter(lambda n: n >= 0, values)\nsquares = map(lambda n: n * n, kept)\nprint(list(squares))\nprint([n * n for n in values if n >= 0])",
        output: "[0, 9]\n[0, 9]",
      },
      notes: [
        {
          type: "steps",
          items: [
            "`filter` asks a predicate whether each value should survive. It drops `-2` and keeps `0` and `3`.",
            "`map` squares each survivor. If you squared first, the negative input would become `4` and pass the filter.",
            "`list` requests all remaining results for display. Try `list(squares)` again. The stream is exhausted.",
            "Compare the comprehension. It puts both steps in one place. Passing a named function to `map` can be clearer when several operations reuse it.",
          ],
        },
      ],
    },
    {
      heading: "Know the limits",
      body: [
        "A lambda body is limited to one expression. It cannot contain ordinary statements such as assignment, a loop, or a multi-step try block. A conditional expression is still one expression, but nesting several of them often makes code hard to read.",
        "Use def when the operation needs multiple steps, validation, a docstring, a useful name in a traceback, or separate tests. Lambdas are a compact tool, not a requirement for functional-style code; a named function works wherever a callable is accepted.",
      ],
      notes: [
        {
          type: "tip",
          title: "Readability check",
          text: "If a lambda needs a comment to explain its expression, give the operation a descriptive name with def.",
        },
      ],
    },
    {
      heading: "Reproduce a delayed lookup",
      body: [
        "At creation time each lambda refers to the same loop variable. By the time the calls happen the loop has assigned 2 to that variable. An ordinary nested def would show the same behavior.",
        "In the repair below, a parameter receives a default when each function is created. That is a snapshot of a reference. A mutable object behind the reference could still change.",
      ],
      code: {
        language: "python",
        label: "Run after the loop",
        source: "callbacks = [lambda: n for n in range(3)]\nprint([call() for call in callbacks])",
        output: "[2, 2, 2]",
      },
    },
    {
      heading: "Watch for late-bound loop variables",
      body: [
        "A function that closes over a loop variable looks up that name when the function runs. Decide when your callback should get its value, then test it after the loop finishes.",
      ],
      code: {
        language: "python",
        label: "Bind each callback's value",
        source:
          "callbacks = [lambda value=value: value for value in range(3)]\nprint([callback() for callback in callbacks])  # [0, 1, 2]",
        output: "[0, 1, 2]",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "For a live lookup, `lambda: value` reads the shared binding at call time. All callbacks can see the final loop value.",
            "To remember each iteration’s value, `lambda value=value: value` binds the current object as a default when the function is created.",
            "For a longer rule, return the callback from a small factory function. Each call to the factory gives it a separate binding.",
          ],
        },
      ],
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
    prompt:
      'Sort [("book", 8), ("map", 3), ("story", 5), ("art", 3)] by count, then alphabetically for equal counts. Keep the source unchanged and print both.',
    hints: ["Return a pair as the key.", "Make the number the first component, then the label."],
    format: "code",
    solution:
      'pairs = [("book", 8), ("map", 3), ("story", 5), ("art", 3)]\nordered = sorted(pairs, key=lambda pair: (pair[1], pair[0]))\nprint(ordered)\nprint(pairs)',
    output:
      "[('art', 3), ('map', 3), ('story', 5), ('book', 8)]\n[('book', 8), ('map', 3), ('story', 5), ('art', 3)]",
    explanation:
      "Tuple comparison examines the second component only for equal first components. Without it, stability would leave map before art.",
  },
  sources: [
    {
      label: "Python Tutorial: lambda expressions",
      url: "https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions",
    },
    { label: "Python Tutorial: sorting techniques", url: "https://docs.python.org/3/howto/sorting.html" },
  ],
};

export default lesson;
