import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-command-line-arguments", pathSlug: "python-and-data-foundations",
  title: "Command-Line Arguments", duration: "18 min",
  summary: "Accept a file name from the command line and explain how to run a script.",
  objectives: ["Describe a command-line argument", "Use argparse to read a file name", "Give a clear error when a file cannot be read"],
  prerequisite: "Know how to run a Python file and handle exceptions.",
  sections: [
    { heading: "Pass a value to a program", body: ["A command-line argument is a value written after a program name in the terminal. For example, python3 reading-log.py reading.csv passes reading.csv to the script.", "The terminal starts the program; the script decides how to interpret its arguments. On systems that use the Windows Python launcher, the command may start with py instead."] },
    { heading: "Use argparse", body: ["The standard library's argparse module describes the arguments a program accepts and creates a helpful --help message.", "This example supplies a list to parse_args so you can run it unchanged in the browser. In a real script, use parse_args() without a list to read the actual command line."], code: { language: "python", label: "Read a file name", source: 'import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument("path", nargs="?", default="reading.csv")\nargs = parser.parse_args(["practice.csv"])\nprint(args.path)', output: "practice.csv" } },
    { heading: "Handle file errors", body: ["After reading the path, open the file with an explicit encoding. If it is missing or cannot be read, explain the problem and return a nonzero exit status rather than printing a successful summary.", "Keep parsing, loading data, and calculating results in separate functions. This makes it easier to test each part with small examples."] },
    { heading: "Document usage", body: ["A README should state the supported Python version, a command that runs the program, the input file format, and an example result.", "Before sharing your project, run that command from a fresh terminal and check that it works with the documented file location."] },
  ],
  recap: ["Arguments let a user supply values when launching a program.", "argparse provides parsing and help; report file errors clearly."],
  check: { question: "What does argparse.parse_args() read when called with no argument?", options: ["The program's command-line arguments", "Every file on the computer", "The contents of a CSV file"], answer: 0, feedback: "parse_args() reads the command-line arguments. Opening and reading a file is a separate step." },
  exercise: { prompt: 'Use argparse to read a positional path from the example list ["reading.csv"] and print it.', hints: ["Create an ArgumentParser and add a positional argument called path.", "Pass the example list to parse_args()."], solution: 'import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument("path")\nargs = parser.parse_args(["reading.csv"])\nprint(args.path)  # reading.csv' },
  sources: [{ label: "Python: argparse tutorial", url: "https://docs.python.org/3/howto/argparse.html" }],
};
export default lesson;
