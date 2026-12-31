import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-console-input",
  pathSlug: "java-programming-foundations",
  title: "Console Input and Parsing",
  summary:
    "Turn text from the terminal into validated values while keeping blank lines, bad numbers and end of input distinct.",
  duration: "35 min",
  prerequisite: "You can follow a loop and use a guard before a calculation.",
  objectives: [
    "Read complete lines",
    "Separate conversion from range checks",
    "Rehearse a terminal session in memory",
  ],
  sections: [
    {
      heading: "Choose what counts as one answer",
      notes: [
        {
          type: "bullets",
          items: [
            "`next()` reads a token using whitespace as the usual delimiter. A two-word title becomes two answers.",
            "`nextLine()` consumes the rest of the current line and its separator, returning the text without that separator.",
            "`nextInt()` can leave the rest of the line behind. Reading whole lines and parsing them consistently avoids an unexpected empty title.",
          ],
        },
      ],
      body: [
        "A shell supplies command arguments before main starts. A console reader can wait for additional text while the program runs. A title can contain spaces, so use a whole line as the unit of input. A Scanner can read a fixed string during development and a terminal later.",
      ],
    },
    {
      heading: "Replay the same session",
      code: {
        language: "java",
        label: "Lines.java",
        source:
          'import java.util.Scanner;\n\npublic class Lines {\n    public static void main(String[] args) throws Exception {\n        try (Scanner input = new Scanner("Long Walk\\n\\n25\\n")) {\n            while (input.hasNextLine()) {\n                System.out.println("[" + input.nextLine() + "]");\n            }\n        }\n    }\n}',
        output: "[Long Walk]\n[]\n[25]",
      },
      body: [
        "The escape sequence backslash-n puts a newline in the sample input. The loop asks whether a line exists before reading it. At a terminal that check may wait for the user. Inside the example the string has a known end.",
      ],
    },
    {
      heading: "Distinguish a failed conversion from an invalid count",
      code: {
        language: "java",
        label: "Minutes.java",
        source:
          'public class Minutes {\n    public static void main(String[] args) throws Exception {\n        for (String raw : new String[]{" 0 ", "-1", "ten"}) {\n            try {\n                int minutes = Integer.parseInt(raw.strip());\n                System.out.println(minutes < 0 ? "outside range" : "record " + minutes);\n            } catch (NumberFormatException error) {\n                System.out.println("enter digits");\n            }\n        }\n    }\n}',
        output: "record 0\noutside range\nenter digits",
      },
      body: [
        "Remove surrounding whitespace when it carries no meaning. Integer.parseInt then accepts a signed decimal integer that fits an int. A negative answer passes that conversion. Your program must decide whether the number belongs in its allowed range.",
      ],
    },
    {
      heading: "Connect the terminal",
      notes: [
        {
          type: "steps",
          items: [
            "In Lines.java replace the fixed string argument with `System.in`. Start the program and enter a title, an empty line and 25.",
            "Signal end of input at a fresh prompt with Ctrl+D on macOS or Linux, or Ctrl+Z followed by Enter in a Windows console.",
            "Run the conversion example with an integer above 2147483647. The same conversion handler also catches an out-of-range representation.",
          ],
        },
      ],
      body: [
        "The try block owns its Scanner and closes it on exit. Closing a scanner over System.in also closes the underlying input. Keep one owner for the whole session and pass the scanner into helpers. A later lesson explains the cleanup mechanism.",
      ],
    },
  ],
  check: {
    question: "What does hasNextLine() report for a pending blank line?",
    answer: 1,
    options: ["false", "true", "It throws NumberFormatException"],
    feedback: "A blank line is a real line. Reading it returns empty text.",
  },
  exercise: {
    format: "local",
    prompt:
      "Read the three lines 4, blank and 6 from a string. Skip blank lines, accept only nonnegative integers and print the sum. Show how a malformed nonblank line is reported.",
    hints: [
      "Keep the original lines and normalize a copy of each one.",
      "Check isBlank before parseInt and put only the conversion and check inside the try block.",
    ],
    solution:
      'import java.util.Scanner;\n\npublic class Practice {\n    public static void main(String[] args) throws Exception {\n        int total = 0;\n        try (Scanner in = new Scanner("4\\n\\n6\\n")) {\n            while (in.hasNextLine()) {\n                String line = in.nextLine().strip();\n                if (line.isEmpty()) continue;\n                try {\n                    int n = Integer.parseInt(line);\n                    if (n < 0) System.out.println("negative");\n                    else total = Math.addExact(total, n);\n                } catch (NumberFormatException error) {\n                    System.out.println("invalid number");\n                }\n            }\n        }\n        System.out.println(total);\n    }\n}',
    output: "10",
    explanation:
      "The blank line makes no contribution. Replace 6 with six to see the diagnostic followed by the subtotal for accepted lines.",
  },
  recap: [
    "Decide whether an answer is a token or a line.",
    "Check for end of input before reading.",
    "Validate the meaning after conversion.",
  ],
  sources: [
    {
      label: "Further reading",
      url: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Scanner.html",
    },
  ],
};

export default lesson;
