import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-methods-and-recursion",
  pathSlug: "java-programming-foundations",
  title: "Method Calls, Scope and Recursion",
  summary:
    "Trace arguments across calls, distinguish reassignment from mutation and build a recursive calculation with a stopping rule.",
  duration: "45 min",
  prerequisite: "You can write a loop, call a method and read an array element.",
  objectives: [
    "Follow pass by value",
    "Resolve overloads from declared types",
    "Compare a recursive sum with a loop",
  ],
  sections: [
    {
      heading: "Read a signature before the body",
      notes: [
        {
          type: "bullets",
          items: [
            "`static` methods belong to the class. An instance method has a receiver, the object used to make the call.",
            "Overloading allows different parameter lists under one name. Changing only the return type cannot distinguish two overloads.",
            "The compiler uses the declared argument types to select an overload. Compare the calls below, where the runtime object stays the same.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Overload.java",
        source:
          'public class Overload {\n    static String kind(String x) { return "text"; }\n    static String kind(Object x) { return "object"; }\n\n    public static void main(String[] args) throws Exception {\n        String title = "River";\n        Object item = title;\n        System.out.println(kind(title));\n        System.out.println(kind(item));\n    }\n}',
        output: "text\nobject",
      },
      body: [
        "A method declaration gives the return type, method name and parameters. A call supplies arguments in order. The compiler checks that they can be passed to the parameters. A local name belongs to its enclosing block and a new call gets fresh parameter values.",
      ],
    },
    {
      heading: "Draw a box for each parameter",
      code: {
        language: "java",
        label: "Change.java",
        source:
          "public class Change {\n    static void edit(int n, int[] values) {\n        n++;\n        values[0]++;\n        values = new int[]{99};\n    }\n\n    public static void main(String[] args) throws Exception {\n        int number = 5;\n        int[] row = {5};\n        edit(number, row);\n        System.out.println(number);\n        System.out.println(row[0]);\n    }\n}",
        output: "5\n6",
      },
      body: [
        "Java passes values. An int parameter gets a number. An array parameter gets a copy of a reference. Reassigning either parameter changes its own local box. Following a reference and writing a slot changes the shared array.",
      ],
    },
    {
      heading: "Make the recursive call smaller",
      code: {
        language: "java",
        label: "RecursiveSum.java",
        source:
          'public class RecursiveSum {\n    static long sum(int n) {\n        if (n < 0) throw new IllegalArgumentException("negative");\n        if (n == 0) return 0;\n        return n + sum(n - 1);\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(sum(3));\n    }\n}',
        output: "6",
      },
      body: [
        "Let sum(n) mean the total from one through n for a small nonnegative n. Zero has an immediate answer. Every other result needs n plus the answer for one fewer number. A return ends only the current call.",
      ],
    },
    {
      heading: "Count the pending work",
      notes: [
        {
          type: "steps",
          items: [
            "Trace zero, one and three. Check which calls do no further work.",
            "Try a negative argument. The guard must reject it before subtracting one.",
            "For an unbounded sequence prefer a loop. For a nested tree, recursion can mirror the structure when depth is bounded.",
          ],
        },
      ],
      body: [
        "Both the loop and this recursion visit a linear number of values. A loop reuses a fixed number of variables. This recursion keeps a frame for every pending addition and can exhaust the stack long before the largest legal int. Use small inputs in the lab.",
      ],
    },
  ],
  check: {
    question: "Which change can a caller observe after passing an int array?",
    answer: 0,
    options: [
      "Writing to a slot in the original array",
      "Reassigning the parameter to a new array",
      "Renaming the parameter",
    ],
    feedback: "The method receives its own copy of a reference to the same array.",
  },
  exercise: {
    format: "local",
    prompt:
      "Sum a small array recursively without copying subarrays. Start at index zero and test {4, 2, 7} and an empty array.",
    hints: [
      "Pass the current index to a helper.",
      "The suffix starting at length contributes zero. Advance by exactly one on every call.",
    ],
    solution:
      "public class Practice {\n    static long total(int[] values, int i) {\n        if (i == values.length) return 0;\n        return values[i] + total(values, i + 1);\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(total(new int[]{4, 2, 7}, 0));\n        System.out.println(total(new int[0], 0));\n    }\n}",
    output: "13\n0",
    explanation:
      "A shared array and a changing index avoid slice copies. The call stack still grows by one frame per item, so use a loop for long inputs.",
  },
  recap: [
    "The caller and method own separate parameter bindings.",
    "Each recursive path must reach a base case.",
    "Count the space for suspended calls as well as the work per call.",
  ],
  sources: [{ label: "Further reading", url: "https://dev.java/learn/classes-objects/defining-methods/" }],
};

export default lesson;
