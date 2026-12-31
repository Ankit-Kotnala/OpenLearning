import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "java-array-algorithms",
  pathSlug: "java-programming-foundations",
  title: "Sorting, Searching and Array Costs",
  summary:
    "Search an unsorted shelf, sort a copy and use a shrinking interval to locate a boundary among duplicates.",
  duration: "40 min",
  prerequisite: "You can index and clone an array and return a result from a method.",
  objectives: [
    "Compare linear and binary search",
    "Keep a half-open interval valid",
    "Read a negative search result",
  ],
  sections: [
    {
      heading: "Set a precise search contract",
      code: {
        language: "java",
        label: "Scan.java",
        source:
          "public class Scan {\n    static int first(int[] a, int key) {\n        for (int i = 0; i < a.length; i++) {\n            if (a[i] == key) return i;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) throws Exception {\n        int[] ids = {8, 3, 3, 7};\n        System.out.println(first(ids, 3));\n        System.out.println(first(ids, 5));\n    }\n}",
        output: "1\n-1",
      },
      body: [
        "Do you need an original position, any matching position in sorted order, or the first position where a value could be inserted? Those are three different results. Write the intended result for a duplicate and a miss before selecting an algorithm.",
      ],
    },
    {
      heading: "Pay for sorting only when it helps",
      notes: [
        {
          type: "bullets",
          items: [
            "`Arrays.sort` rearranges an array in place. Clone first to retain the original order.",
            "`Arrays.binarySearch` may select any equal item. A negative result encodes the insertion point as `-result - 1`.",
            "A sorted array makes a lookup fast. Inserting into a new array still requires copying elements.",
          ],
        },
      ],
      code: {
        language: "java",
        label: "Search.java",
        source:
          "import java.util.Arrays;\n\npublic class Search {\n    public static void main(String[] args) throws Exception {\n        int[] ids = {8, 3, 3, 7};\n        int[] sorted = ids.clone();\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(sorted));\n        int result = Arrays.binarySearch(sorted, 5);\n        System.out.println(result);\n        System.out.println(-result - 1);\n    }\n}",
        output: "[3, 3, 7, 8]\n-3\n2",
      },
      body: [
        "A scan checks up to n positions. A binary search needs only logarithmically many comparisons, but you must already have the correct order. Sorting a copy uses extra space and loses the original position unless you also carry an index. For one small lookup a scan may win.",
      ],
    },
    {
      heading: "Find the first position at least as large as the target",
      code: {
        language: "java",
        label: "Boundary.java",
        source:
          "public class Boundary {\n    static int lower(int[] a, int key) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] < key) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(lower(new int[]{2, 4, 4, 9}, 4));\n    }\n}",
        output: "1",
      },
      body: [
        "Keep a half-open interval from lo inclusive to hi exclusive. Every earlier value is too small. Every value at or beyond hi already qualifies. When the endpoints meet, they identify the first qualifying position, which may be the array length.",
      ],
    },
    {
      heading: "Prove that the interval shrinks",
      notes: [
        {
          type: "steps",
          items: [
            "Try the empty array. Both bounds begin at zero and there is no read.",
            "Search for a key above every item. The result is the exclusive bound. Check it before indexing.",
            "Search below the smallest value. The insertion point is zero even when the target is absent.",
          ],
        },
      ],
      body: [
        "A loop must make progress even when one candidate remains. Using lo = mid can repeat the same lookup indefinitely. Calculating the midpoint from the difference also avoids adding two large positive indexes directly.",
      ],
    },
  ],
  check: {
    question: "Why does binary search need sorted input?",
    answer: 1,
    options: [
      "Sorting removes all duplicates",
      "A comparison must rule out an entire half",
      "A sorted array has fewer elements",
    ],
    feedback: "Without order, the discarded half may still contain a valid answer.",
  },
  exercise: {
    format: "local",
    prompt: "Find the first position strictly greater than 4 in {2, 4, 4, 9}. Repeat on an empty array.",
    hints: [
      "Start from the lower boundary code.",
      "Equality now belongs to the values you can discard on the left.",
    ],
    solution:
      "public class Practice {\n    static int upper(int[] a, int key) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] <= key) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(upper(new int[]{2, 4, 4, 9}, 4));\n        System.out.println(upper(new int[0], 4));\n    }\n}",
    output: "3\n0",
    explanation:
      "Changing the comparison to <= skips the complete run of equal values. The difference between this upper boundary and the lower boundary counts duplicates.",
  },
  recap: [
    "Define which position you need before choosing a search.",
    "Binary search depends on ordering.",
    "Use half-open bounds and test an empty interval.",
  ],
  sources: [
    {
      label: "Further reading",
      url: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html",
    },
  ],
};

export default lesson;
