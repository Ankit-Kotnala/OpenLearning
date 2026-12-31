import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-functional-interfaces",
  pathSlug: "java-programming-foundations",
  title: "Functional Interfaces and Method References",
  summary: "Turn small behavior choices into arguments and predict when captured state is read.",
  duration: "35 min",
  prerequisite: "You can implement an interface and pass an object to a method.",
  objectives: [
    "Match lambda shapes to interfaces",
    "Compose predicates and transformations",
    "Distinguish a captured reference from a snapshot",
  ],
  sections: [
    {
      heading: "Give a lambda a target",
      notes: [
        {
          type: "bullets",
          items: [
            "`Predicate<String>` tests a string and returns a boolean. `Function<String, Integer>` transforms a string into a number.",
            "`Supplier<String>` computes a value when asked. `Consumer<String>` accepts a value for an effect and returns nothing.",
            "Use `IntUnaryOperator` for an int to int operation without boxing. A standalone lambda assigned to `var` lacks a target signature.",
          ],
        },
      ],
      body: [
        "A lambda is an expression that supplies the implementation of a functional interface. The target type tells the compiler which argument and return types are required. A functional interface has a single abstract method after accounting for inherited signatures and Object methods. Default and static methods can coexist with it.",
      ],
    },
    {
      heading: "Follow a method reference",
      code: {
        language: "java",
        label: "Labels.java",
        source:
          'import java.util.Locale;\nimport java.util.function.*;\n\npublic class Labels {\n    public static void main(String[] args) throws Exception {\n        Function<String, String> clean = String::strip;\n        Predicate<String> present = s -> !s.isBlank();\n        Function<String, String> label = clean.andThen(s -> s.toUpperCase(Locale.ROOT));\n        Consumer<String> show = System.out::println;\n        for (String value : new String[]{" River ", " "}) {\n            show.accept(present.test(value) ? label.apply(value) : "skip");\n        }\n    }\n}',
        output: "RIVER\nskip",
      },
      body: [
        "String::strip names an existing operation. For a Function that accepts one string, that argument becomes the receiver. The lambda s -> s.strip() has the same purpose here. The double colon supplies a callable operation. Parentheses on a method call ask for its result immediately.",
      ],
    },
    {
      heading: "Capture a reference deliberately",
      notes: [
        {
          type: "steps",
          items: [
            "Create a supplier from the list’s size method. Call it before and after adding a title.",
            "Save the size in an int before the edit and return that number from a second supplier. Compare both outcomes.",
            "Try reassigning the list variable after creating a lambda that reads it. The compiler rejects the capture. Restore the original binding.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Capture.java",
        source:
          'import java.util.ArrayList;\nimport java.util.function.IntSupplier;\n\npublic class Capture {\n    public static void main(String[] args) throws Exception {\n        var books = new ArrayList<String>();\n        IntSupplier live = () -> books.size();\n        int size = books.size();\n        IntSupplier snapshot = () -> size;\n        System.out.println(live.getAsInt());\n        books.add("A");\n        System.out.println(live.getAsInt());\n        System.out.println(snapshot.getAsInt());\n    }\n}',
        output: "0\n1\n0",
      },
      body: [
        "A lambda can read a local variable that is final or effectively final. A local is effectively final when its value is never reassigned after initialization. The object reached through a stable reference can still change. A delayed operation may therefore observe a later state.",
      ],
    },
    {
      heading: "Combine rules without hiding failures",
      body: [
        "A predicate built with and evaluates the second check only when the first succeeds. Put a null guard first if the next operation reads a method on the value.",
        "A lambda that grows into several branches is often easier to test as a named method. Match checked exceptions to the interface’s declared failure contract.",
      ],
    },
  ],
  check: {
    question: "When does a Supplier compute its result?",
    answer: 2,
    options: [
      "Always when the lambda is created",
      "Only when the compiler checks it",
      "When its get method executes",
    ],
    feedback:
      "Creating the supplier makes a callable object available. The body runs on each invocation of get.",
  },
  exercise: {
    format: "local",
    prompt:
      "Compose two predicates to accept a non-null title containing at least three characters after trimming. Try null, a padded A and River.",
    hints: [
      "Start with Objects::nonNull.",
      "Use Predicate.and to run the length check only after the guard passes.",
    ],
    solution:
      'import java.util.Objects;\nimport java.util.function.Predicate;\n\npublic class Practice {\n    public static void main(String[] args) throws Exception {\n        Predicate<String> present = Objects::nonNull;\n        Predicate<String> valid = present.and(s -> s.strip().length() >= 3);\n        for (String text : new String[]{null, " A ", "River"}) System.out.println(valid.test(text));\n    }\n}',
    output: "false\nfalse\ntrue",
    explanation:
      "The null case completes safely because the second predicate is skipped. Trimming before measuring prevents padding from satisfying the rule.",
  },
  recap: [
    "Choose a functional interface from its inputs and output.",
    "A method reference supplies behavior to a caller.",
    "A captured reference can still lead to mutable state.",
  ],
  sources: [
    {
      label: "Further reading",
      url: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/function/package-summary.html",
    },
  ],
};

export default lesson;
