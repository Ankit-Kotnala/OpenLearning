import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-reading-json", pathSlug: "python-and-data-foundations",
  title: "Reading and Writing JSON", duration: "20 min",
  summary: "Turn JSON text into Python values and check its shape before use.",
  objectives: ["Decode and encode JSON", "Identify lists and dictionaries in decoded data", "Validate a field before calculating with it"],
  prerequisite: "Understand strings, lists, dictionaries, and exceptions.",
  sections: [
    { heading: "Decode JSON", body: ["JSON is a text format used for structured data. json.loads() decodes a JSON string into Python values: an array becomes a list, an object becomes a dictionary, and null becomes None.", "JSON text has its own syntax. For example, object keys use double quotes, even when the Python string containing the JSON uses single quotes."], code: { language: "python", label: "Decode a reading record", source: 'import json\n\ntext = \'{"day": "Monday", "minutes": 20}\'\nrecord = json.loads(text)\nprint(record["day"])\nprint(record["minutes"] + 5)', output: "Monday\n25" } },
    { heading: "Encode values", body: ["json.dumps() produces JSON text from supported Python values. Use json.load() and json.dump() with an open file when reading or writing directly to a file.", "Choose file paths and write modes deliberately. Opening a file in write mode can replace existing data."], code: { language: "python", label: "Encode a record", source: 'import json\n\nrecord = {"day": "Monday", "minutes": 20}\ntext = json.dumps(record)\nprint(json.loads(text)["minutes"])', output: "20" } },
    { heading: "Validate the data", body: ["Successful decoding proves the JSON syntax was accepted, not that the result is the shape your program expects. Check that a record is a dictionary and contains the fields your program needs.", "For a non-negative whole-number field, check its type and range. bool is a subclass of int in Python, so type(value) is int excludes True and False when they are not valid counts."], code: { language: "python", label: "Validate a count", source: 'record = {"minutes": -1}\nvalue = record.get("minutes")\nif type(value) is int and value >= 0:\n    print("Valid")\nelse:\n    print("Invalid")', output: "Invalid" } },
    { heading: "Handle errors", body: ["json.loads() raises json.JSONDecodeError for invalid JSON. Catch it at a boundary where you can tell the user what went wrong; do not silently treat bad data as an empty dataset.", "Test a valid record, malformed JSON, a missing field, a negative number, and a boolean before relying on input from a file or service."] },
  ],
  recap: ["JSON decoding returns Python values, which still need validation.", "Use loads and dumps for text; use load and dump with files."],
  check: { question: "Does valid JSON guarantee a minutes field is a non-negative integer?", options: ["No; check the field and its value", "Yes; the JSON parser checks the application rule", "Only if it is printed"], answer: 0, feedback: "The JSON parser checks syntax. Your program must validate the expected fields, types, and ranges." },
  exercise: { prompt: 'Decode the JSON string {"minutes": 15} and print its minutes value.', hints: ["Import json.", "Call json.loads(), then use the minutes key."], solution: 'import json\n\nrecord = json.loads(\'{"minutes": 15}\')\nprint(record["minutes"])  # 15' },
  sources: [{ label: "Python: JSON encoding and decoding", url: "https://docs.python.org/3/library/json.html" }],
};
export default lesson;
