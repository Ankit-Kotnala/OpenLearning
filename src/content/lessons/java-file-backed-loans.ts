import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-file-backed-loans",
  pathSlug: "java-programming-foundations",
  title: "Saving and Restoring Loan Data",
  summary:
    "Save a loan snapshot in a small text format, reload it and reject invalid records without exposing a half-loaded catalogue.",
  duration: "50 min",
  prerequisite: "You can read text files, create records, use a map and handle exceptions.",
  objectives: ["Specify a file format", "Validate an entire snapshot", "Plan for failed writes"],
  sections: [
    {
      heading: "Decide exactly what a row means",
      notes: [
        {
          type: "bullets",
          items: [
            "Use uppercase ASCII letters followed by digits for this exercise. Treat `B1` and `B01` as different IDs. Reject duplicates.",
            "Accept exactly `in` for an available copy or `out` for a loan. Reject missing or extra columns, blank rows and unknown states.",
            "A snapshot replaces all previous loan rows. In a larger application, verify the set of IDs against the catalogue and store a format version to support later changes.",
          ],
        },
      ],
      body: [
        "The library tracker keeps one physical copy per ID. Imagine a separate, fixed catalogue of titles. Our snapshot stores only copy IDs and their loan state. We will use UTF-8, one row per copy, with a single tab between fields.",
      ],
    },
    {
      heading: "Round-trip two records",
      notes: [
        {
          type: "steps",
          items: [
            "Predict the second row after loading. The escape sequence `\\t` becomes a single tab in memory.",
            "Compare the lists, then inspect one field. A byte-for-byte comparison would also care about line endings.",
            "Delete the temporary file in a finally block. For a large file, stream one line at a time and still stage the parsed result until validation succeeds.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Snapshot.java",
        source:
          'import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.List;\n\npublic class Snapshot {\n    public static void main(String[] args) throws java.io.IOException {\n        Path file = Files.createTempFile("loans", ".txt");\n        try {\n            var rows = List.of("B1\\tin", "B2\\tout");\n            Files.write(file, rows);\n            var restored = Files.readAllLines(file);\n            System.out.println(rows.equals(restored));\n            System.out.println(restored.get(1).split("\\t", -1)[1]);\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}',
        output: "true\nout",
      },
      body: [
        "The tab and line break serve different purposes. Files.write inserts the platform line separator after each row. Files.readAllLines strips the line terminators but leaves each tab intact. Both overloads here use UTF-8.",
      ],
    },
    {
      heading: "Reject a malformed snapshot as a unit",
      notes: [
        {
          type: "bullets",
          items: [
            "Change the second row to `B2\\tin` and rerun. Both new rows now appear.",
            "Try a third column or a missing state. Use a one-based line number so someone can find the problem in a text editor.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Restore.java",
        source:
          'import java.util.List;\nimport java.util.Map;\nimport java.util.TreeMap;\n\npublic class Restore {\n    static Map<String, String> parse(List<String> rows) {\n        var staged = new TreeMap<String, String>();\n        int line = 0;\n        for (String row : rows) {\n            line++;\n            String[] parts = row.split("\\t", -1);\n            if (parts.length != 2 || !parts[0].matches("[A-Z]+[0-9]+")\n                    || !List.of("in", "out").contains(parts[1])\n                    || staged.putIfAbsent(parts[0], parts[1]) != null) {\n                throw new IllegalArgumentException("invalid row " + line);\n            }\n        }\n        return staged;\n    }\n\n    public static void main(String[] args) {\n        Map<String, String> live = Map.of("B1", "in");\n        try {\n            live = parse(List.of("B1\\tout", "B1\\tin"));\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n        System.out.println(live);\n    }\n}',
        output: "invalid row 2\n{B1=in}",
      },
      body: [
        "Parse into a fresh map. The negative split limit preserves an empty final field, so a trailing tab is detectable. A duplicate on line two invalidates the whole batch. The assignment to live takes effect only when the method returns normally.",
      ],
    },
    {
      heading: "Plan for an interrupted save",
      notes: [
        {
          type: "bullets",
          items: [
            "Ask for `StandardCopyOption.ATOMIC_MOVE`. When a target exists, replacement behavior depends on the provider. Test it on your deployment file system.",
            "If atomic replacement is unavailable, keep the old file and report failure. Clean up unneeded temporary files. An atomic rename alone does not guarantee durability after a power loss.",
            "If two librarians save at once, the later snapshot may overwrite the earlier change. Consider a transaction with a version check when edits are shared.",
          ],
        },
      ],
      body: [
        "Writing over the only good file can leave a partial snapshot after a failure. For one writer, choose a temporary file in the destination directory, write every validated row, close it, then request an atomic move to publish the result.",
      ],
    },
  ],
  check: {
    question: "Why parse the whole file into a temporary map before replacing the live catalogue?",
    answer: 0,
    options: [
      "A later bad row can fail without changing live data",
      "A map automatically checks the file encoding",
      "Temporary maps prevent concurrent writes to disk",
    ],
    feedback:
      "The caller only receives a replacement once every row has passed validation. Separate coordination is needed for multiple writers.",
  },
  exercise: {
    format: "local",
    prompt:
      "Write B1 out and B2 in as tab-separated rows in a temporary UTF-8 file. Reload the file, count the exact out states and reject a row with a missing state. Print the result and clean up the file.",
    hints: [
      "Use Files.write and Files.readAllLines with a temporary Path.",
      "Split with a negative limit and check the length before reading index one.",
    ],
    solution:
      'import java.nio.file.Files;\nimport java.util.List;\n\npublic class Practice {\n    public static void main(String[] args) throws java.io.IOException {\n        var file = Files.createTempFile("practice", ".txt");\n        try {\n            Files.write(file, List.of("B1\\tout", "B2\\tin"));\n            int active = 0;\n            for (String row : Files.readAllLines(file)) {\n                String[] fields = row.split("\\t", -1);\n                if (fields.length != 2 || !List.of("in", "out").contains(fields[1])) {\n                    throw new IllegalArgumentException("invalid loan state");\n                }\n                if (fields[1].equals("out")) active++;\n            }\n            System.out.println(active + " active loan");\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}',
    output: "1 active loan",
    explanation:
      "The file holds two complete rows and exactly one active loan. Replace the second state with an empty string to exercise the error path. The finally block runs either way.",
  },
  recap: [
    "Specify field rules, encoding and duplicate handling.",
    "Validate all rows before switching the live reference.",
    "Treat publication, durability and concurrent writes as separate problems.",
  ],
  sources: [
    {
      label: "Further reading",
      url: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html",
    },
  ],
};

export default lesson;
