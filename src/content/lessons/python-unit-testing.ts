import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-unit-testing", pathSlug: "python-and-data-foundations",
  title: "Testing Python Functions", duration: "22 min",
  summary: "Write repeatable checks for a function's normal and boundary cases.",
  objectives: ["Explain an expected result", "Write a small unittest test", "Test an empty input"],
  prerequisite: "Understand functions, lists, and return values.",
  sections: [
    { heading: "Choose a small example", body: ["A test compares what a program actually does with an expected result. Choose a small input and calculate the expected answer independently, rather than repeating the production calculation in the test.", "For reading minutes of 20 and 40, the expected total is 60. A clear test should make the input, action, and expected result easy to see."], code: { language: "python", label: "Check a total", source: 'def total_minutes(values):\n    return sum(values)\n\nassert total_minutes([20, 40]) == 60\nprint("Check passed")', output: "Check passed" } },
    { heading: "Use unittest", body: ["The standard library's unittest module groups named tests and reports which ones pass or fail. assertEqual compares an actual result with an expected result.", "The explicit argument list below keeps the example independent of arguments used by the surrounding environment. In a local test file, you can run python -m unittest test_reading.py."], code: { language: "python", label: "A repeatable test", source: 'import unittest\n\ndef total_minutes(values):\n    return sum(values)\n\nclass TestReading(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(total_minutes([20, 40]), 60)\n\n    def test_empty(self):\n        self.assertEqual(total_minutes([]), 0)\n\nunittest.main(argv=["test_reading"], exit=False)' } },
    { heading: "Test boundaries", body: ["Include an empty collection, a single value, and values at important boundaries. If invalid input should raise an error, test that behavior as well as the successful case.", "For file handling, use a temporary directory or in-memory data so tests do not overwrite your own files or depend on your working directory."] },
    { heading: "Investigate failures", body: ["A failed test is useful feedback. Read its expected and actual values, reproduce the problem, and change one thing at a time.", "Passing tests increase confidence but do not prove that every possible input works. Add cases when you discover a missing rule or bug."] },
  ],
  recap: ["Calculate expected values independently.", "Test normal results, boundary cases, and specified errors."],
  check: { question: "Why test a function with an empty list?", options: ["To check an important boundary case", "To guarantee every program is correct", "To install unittest"], answer: 0, feedback: "An empty input is a useful boundary. A test suite increases confidence but cannot prove every case." },
  exercise: { prompt: "Write an assertion that checks sum([2, 3]) returns 5, then print a confirmation.", hints: ["Use assert with ==.", "Call sum on the list and compare it with 5."], solution: 'assert sum([2, 3]) == 5\nprint("Check passed")' },
  sources: [{ label: "Python: unittest", url: "https://docs.python.org/3/library/unittest.html" }],
};
export default lesson;
