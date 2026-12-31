import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-conditions-and-operators",
  pathSlug: "java-programming-foundations",
  title: "Java Operators and Decisions",
  summary:
    "Translate a borrowing rule into comparisons and prove that its boundary cases go to the right branch.",
  duration: "35 min",
  prerequisite: "You can declare integers, strings and booleans.",
  objectives: [
    "Read precedence and equality",
    "Guard a dependent operation",
    "Distinguish exclusive and independent checks",
  ],
  sections: [
    {
      heading: "Read an expression in the order Java uses",
      notes: [
        {
          type: "bullets",
          items: [
            "`*`, `/` and `%` bind more tightly than `+` and `-`. Write `(2 + 3) * 4` when the addition belongs together.",
            "`=` assigns. `==` compares two primitive values, or the identities of two references. Compare String contents using `equals`.",
            "`!` negates a boolean. Comparisons bind before `&&`, which binds before `||`. Parentheses can make a mixed policy easier to check.",
          ],
        },
      ],
      body: [
        "An expression produces a value. In a statement such as int free = capacity - used, the right side is evaluated first. Assignment stores the result. A comparison produces a boolean that an if statement can test directly.",
      ],
    },
    {
      heading: "Test a borrowing policy",
      code: {
        language: "java",
        label: "Access.java",
        source:
          "public class Access {\n    public static void main(String[] args) throws Exception {\n        boolean member = true;\n        boolean librarian = false;\n        int available = 1;\n        System.out.println((member || librarian) && available > 0);\n        available = 0;\n        System.out.println((member || librarian) && available > 0);\n        System.out.println(member || librarian && available > 0);\n    }\n}",
        output: "true\nfalse\ntrue",
      },
      body: [
        "Members can borrow when at least one copy is free. A librarian may bypass membership, but even a librarian needs an available copy. Write the two routes to permission inside parentheses to make that shared condition visible.",
      ],
    },
    {
      heading: "Stop before an invalid operation",
      code: {
        language: "java",
        label: "Guard.java",
        source:
          'public class Guard {\n    public static void main(String[] args) throws Exception {\n        int count = 0;\n        int total = 20;\n        boolean met = count > 0 && total / count >= 5;\n        System.out.println(met);\n        String message = count == 0 ? "no readings" : "ready";\n        System.out.println(message);\n    }\n}',
        output: "false\nno readings",
      },
      body: [
        "Conditional AND stops after a false left operand. Conditional OR stops after a true one. Use that evaluation order whenever the next operation requires an earlier check. The single operators & and | evaluate both boolean operands and are unsuitable for this guard.",
      ],
    },
    {
      heading: "Choose one outcome or several",
      notes: [
        {
          type: "steps",
          items: [
            "For a score of 80, test the higher threshold first. Write down which message should appear.",
            "Try 79, 50 and 49. Explain why the lower test need only compare with 50.",
            "Move the lower test first. A score of 80 now enters that branch before the higher comparison has a chance.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Grade.java",
        source:
          'public class Grade {\n    public static void main(String[] args) throws Exception {\n        int score = 80;\n        if (score >= 80) {\n            System.out.println("distinction");\n        } else if (score >= 50) {\n            System.out.println("pass");\n        } else {\n            System.out.println("retry");\n        }\n    }\n}',
        output: "distinction",
      },
      body: [
        "An if with an else chooses exactly one branch. In an else-if chain, the first successful condition wins. Independent if statements can all run. Braces keep a later edit inside the intended branch. The conditional expression with a question mark chooses between two values and evaluates only the selected arm.",
      ],
    },
  ],
  check: {
    question: "What happens in false && risky() when risky returns boolean?",
    answer: 2,
    options: ["The call runs once", "The expression has an integer result", "The call is skipped"],
    feedback: "The left operand already decides the result of a conditional AND.",
  },
  exercise: {
    format: "local",
    prompt:
      "A reader needs an active card, no overdue loans and at least one available copy. Print the decision with one copy and again with zero.",
    hints: [
      "Use a boolean for each yes-or-no fact.",
      "Negate overdue and compare copies explicitly with zero.",
    ],
    solution:
      "public class Practice {\n    public static void main(String[] args) throws Exception {\n        boolean active = true;\n        boolean overdue = false;\n        int copies = 1;\n        System.out.println(active && !overdue && copies > 0);\n        copies = 0;\n        System.out.println(active && !overdue && copies > 0);\n    }\n}",
    output: "true\nfalse",
    explanation:
      "All three requirements must hold together. Testing the first unavailable count catches an accidental >= comparison.",
  },
  recap: [
    "Use parentheses to show which rules apply to everyone.",
    "Place the guard to the left of a dependent calculation.",
    "Test both sides of every threshold.",
  ],
  sources: [{ label: "Further reading", url: "https://dev.java/learn/language-basics/" }],
};

export default lesson;
