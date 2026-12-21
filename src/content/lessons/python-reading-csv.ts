import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-reading-csv", pathSlug: "python-and-data-foundations",
  title: "Reading CSV Files", duration: "22 min",
  summary: "Read rows by column name and validate values before summarizing them.",
  objectives: ["Read CSV rows with DictReader", "Convert numeric text deliberately", "Recognize missing and invalid data"],
  prerequisite: "Understand dictionaries, files, loops, and exceptions.",
  sections: [
    { heading: "Rows and column names", body: ["CSV is a common text format for tabular data. Python's csv module handles quoting and separators that are easy to mishandle by splitting each line yourself.", "DictReader uses the first row as column names. StringIO provides an in-memory file for this example, so you can run it in the browser editor."], code: { language: "python", label: "Read named columns", source: 'import csv\nfrom io import StringIO\n\nsample = "day,minutes\\nMonday,20\\nTuesday,40\\n"\nfor row in csv.DictReader(StringIO(sample)):\n    print(row["day"], int(row["minutes"]))', output: "Monday 20\nTuesday 40" } },
    { heading: "Read a file", body: ["For a file on your computer, use with open('reading.csv', encoding='utf-8', newline='') as source, then pass source to csv.DictReader. The with block closes the file when you finish.", "A relative file name is resolved from the current working directory. The browser editor uses temporary files, so use a local Python installation for the project file."] },
    { heading: "Validate before calculating", body: ["A CSV reader gives you text. Check that the required headers exist, then convert minutes with int() and reject negative or missing values. Parsing a row does not establish that its contents make sense.", "Choose how to report invalid rows. In the project, skip each invalid row with a warning so it is not silently included in the total."], code: { language: "python", label: "Check a value", source: 'text = "-2"\ntry:\n    minutes = int(text)\n    if minutes < 0:\n        raise ValueError("minutes must be non-negative")\nexcept ValueError:\n    print("Invalid minutes")', output: "Invalid minutes" } },
    { heading: "Check the result", body: ["Use a small sample whose total you can calculate by hand. Also try a header-only file, a missing column, and a malformed value before trusting a larger dataset.", "When there are no valid rows, report that there is no data instead of dividing by zero to calculate an average."] },
  ],
  recap: ["Use the csv module to read rows and column names.", "Convert and validate text before using it as a number."],
  check: { question: "What type is a value read by csv.DictReader before you convert it?", options: ["Usually text", "Always an integer", "A Python function"], answer: 0, feedback: "CSV values are read as strings by default; convert and validate numeric fields." },
  exercise: { prompt: 'Read a CSV with columns day and minutes and one row, Monday,20. Print the minutes as an integer.', hints: ["Use StringIO to create an in-memory file.", "Convert row['minutes'] with int()."], solution: 'import csv\nfrom io import StringIO\n\nsource = StringIO("day,minutes\\nMonday,20\\n")\nfor row in csv.DictReader(source):\n    print(int(row["minutes"]))  # 20' },
  sources: [{ label: "Python: CSV files", url: "https://docs.python.org/3/library/csv.html" }],
};
export default lesson;
