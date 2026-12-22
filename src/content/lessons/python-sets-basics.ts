import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-sets-basics", pathSlug: "python-and-data-foundations",
  title: "Sets and Comprehensions", duration: "18 min",
  summary: "Remove duplicates, test membership, and build collections from existing data.",
  objectives: ["Create a set and check whether it contains a value", "Use a comprehension to transform or filter values", "Choose a predictable order for displayed results"],
  prerequisite: "Understand loops, lists, and strings.",
  sections: [
    { heading: "Collect unique values", body: ["A set stores distinct, hashable values. Converting a list to a set removes duplicate values, while an empty set is written set(); {} creates an empty dictionary.", "Sets do not preserve a meaningful order for display. Sort the result when a person or test needs a predictable sequence."], code: { language: "python", label: "Find distinct tags", source: 'tags = ["python", "sql", "python"]\nunique = set(tags)\nprint(sorted(unique))', output: "['python', 'sql']" } },
    { heading: "Check membership", body: ["Use in to ask whether a value is present. A set is useful when you repeatedly check membership or keep only one copy of each value.", "Sets cannot contain mutable lists because their elements must be hashable. Use a tuple for a fixed pair of suitable values when appropriate."], code: { language: "python", label: "Check a tag", source: 'topics = {"python", "sql"}\nprint("python" in topics)\nprint("java" in topics)', output: "True\nFalse" } },
    { heading: "Build a collection", body: ["A comprehension expresses a small transformation, and it can include a condition. Keep it readable; an ordinary loop is a good choice when the logic needs explanation or error handling.", "This example strips surrounding spaces and makes labels lowercase before collecting unique values. It uses sorted so the displayed order is stable."], code: { language: "python", label: "Normalize tags", source: 'raw = [" SQL ", "sql", "Python"]\ntags = {item.strip().lower() for item in raw}\nprint(sorted(tags))', output: "['python', 'sql']" } },
    { heading: "Consider empty input", body: ["An empty input creates an empty collection. Test that case and decide whether a blank label should be kept or rejected for your application.", "Removing duplicates is not always appropriate: if repeated entries represent separate reading sessions, a list preserves information that a set would discard."] },
  ],
  recap: ["Sets hold unique hashable values.", "Use comprehensions for clear transformations and sort when output order matters."],
  check: { question: "Which expression creates an empty set?", options: ["set()", "{}", "[]"], answer: 0, feedback: "set() creates an empty set. {} creates a dictionary, and [] creates a list." },
  exercise: { prompt: 'Create a set from ["red", "blue", "red"] and print its items in sorted order.', hints: ["Pass the list to set().", "Use sorted() when printing."], solution: 'colors = ["red", "blue", "red"]\nprint(sorted(set(colors)))  # [\'blue\', \'red\']' },
  sources: [{ label: "Python: sets and comprehensions", url: "https://docs.python.org/3/tutorial/datastructures.html#sets" }],
};
export default lesson;
