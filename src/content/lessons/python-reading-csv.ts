import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-reading-csv",
  pathSlug: "python-and-data-foundations",
  title: "Reading CSV Files",
  duration: "35 min",
  summary: "Read a real CSV structure, diagnose damaged rows and export data another reader can parse.",
  objectives: [
    "Parse quoted and multiline records",
    "Detect missing, extra and duplicate columns",
    "Write a CSV round trip and check the result",
  ],
  prerequisite: "You can open text streams, iterate over dictionaries and handle errors.",
  sections: [
    {
      heading: "Rows and column names",
      body: [
        "CSV is a common text format for tabular data. Python's csv module handles quoting and separators that are easy to mishandle by splitting each line yourself.",
        "DictReader uses the first row as column names. StringIO provides an in-memory file for this example, so you can run it in the browser editor.",
      ],
      code: {
        language: "python",
        label: "Read named columns",
        source:
          'import csv\nfrom io import StringIO\n\nsample = "day,minutes\\nMonday,20\\nTuesday,40\\n"\nfor row in csv.DictReader(StringIO(sample)):\n    print(row["day"], int(row["minutes"]))',
        output: "Monday 20\nTuesday 40",
      },
    },
    {
      heading: "Read a file",
      body: [
        "For a file on your computer, use with open('reading.csv', encoding='utf-8', newline='') as source, then pass source to csv.DictReader. The with block closes the file when you finish.",
        "A relative file name is resolved from the current working directory. The browser editor uses temporary files, so use a local Python installation for the project file.",
      ],
    },
    {
      heading: "Distinguish records from lines",
      body: [
        'A quoted CSV field can contain a comma, a doubled quote or even a newline. Splitting on commas or calling splitlines first can corrupt it. Match the producer’s delimiter and quoting policy. StringIO supplies an in-memory stream. With files, newline="" leaves newline handling to csv.',
      ],
      code: {
        language: "python",
        label: "Two records across four lines",
        source:
          'import csv\nfrom io import StringIO\n\ntext = \'title,minutes\\n"River,\\nPart 2",20\\n"He said ""Go""",0\\n\'\nreader = csv.DictReader(StringIO(text, newline=""))\nfor record, row in enumerate(reader, 1):\n    print(record, reader.line_num, repr(row["title"]))',
        output: "1 3 'River,\\nPart 2'\n2 4 'He said \"Go\"'",
      },
      notes: [
        {
          type: "steps",
          items: [
            "The header occupies physical line 1. It supplies the column names.",
            "The quoted title in record 1 spans lines 2 and 3. At its end, `reader.line_num` is 3 while the record count is 1.",
            "The next title contains doubled quotes. Inspect the decoded title and compare both counters. Include both in a diagnostic when a record spans several lines.",
          ],
        },
      ],
    },
    {
      heading: "Validate before calculating",
      body: [
        "A CSV reader gives you text. Check that the required headers exist, then convert minutes with int() and reject negative or missing values. Parsing a row does not establish that its contents make sense.",
        "Choose how to report invalid rows. In the project, skip each invalid row with a warning so it is not silently included in the total.",
      ],
      code: {
        language: "python",
        label: "Check a value",
        source:
          'text = "-2"\ntry:\n    minutes = int(text)\n    if minutes < 0:\n        raise ValueError("minutes must be non-negative")\nexcept ValueError:\n    print("Invalid minutes")',
        output: "Invalid minutes",
      },
    },
    {
      heading: "Check the header before using a row",
      body: [
        "A dictionary has one slot per distinct key. Repeated header names can hide a field. Check the length and the set of names together. Here column order is free, but extra columns are forbidden. Even with strict=True, which catches some quoting errors as csv.Error, you still need to check each row.",
      ],
      code: {
        language: "python",
        label: "Blank, short and long rows",
        source:
          'import csv\nfrom io import StringIO\n\nreader = csv.DictReader(StringIO("day,minutes\\nMon,\\nTue\\nWed,5,6\\n"), strict=True)\nheaders = reader.fieldnames or []\nif len(headers) != 2 or set(headers) != {"day", "minutes"}:\n    raise ValueError("check header")\nfor row in reader:\n    print(row["day"], repr(row["minutes"]), row.get(None))',
        output: "Mon '' None\nTue None None\nWed '5' ['6']",
      },
      notes: [
        {
          type: "bullets",
          items: [
            '`Mon,` has an empty field. Its value is the empty string `""`.',
            "`Tue` lacks the second field. By default `DictReader` pads it with `None`.",
            "`Wed,5,6` has a surplus field. Look under the key `None` for the list of extras.",
          ],
        },
      ],
    },
    {
      heading: "Write through the same format boundary",
      body: [
        "Before exporting, decide how to encode missing data. The default writer can collapse None and empty text into the same representation. For spreadsheet users, also check how their application handles formula-like cells from external sources.",
      ],
      code: {
        language: "python",
        label: "Write and rewind",
        source:
          'import csv\nfrom io import StringIO\n\nstream = StringIO(newline="")\nwriter = csv.DictWriter(stream, fieldnames=["day", "minutes"], lineterminator="\\n")\nwriter.writeheader()\nwriter.writerow({"minutes": 5, "day": "Mon, AM"})\nprint(stream.getvalue(), end="")\nstream.seek(0)\nprint(next(csv.DictReader(stream)))',
        output: "day,minutes\n\"Mon, AM\",5\n{'day': 'Mon, AM', 'minutes': '5'}",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Give `DictWriter` the field order and call `writeheader()` once.",
            'Call `writerow`. The writer quotes `"Mon, AM"` to protect its comma and converts the number to text.',
            "Rewind with `seek(0)` and read the row. Convert numeric fields explicitly because the default reader returns strings.",
          ],
        },
      ],
    },
    {
      heading: "Check the result",
      body: [
        "Use a small sample whose total you can calculate by hand. Also try a header-only file, a missing column, and a malformed value before trusting a larger dataset.",
        "When there are no valid rows, report that there is no data instead of dividing by zero to calculate an average.",
      ],
    },
  ],
  recap: [
    "Use the csv module to read rows and column names.",
    "Convert and validate text before using it as a number.",
  ],
  check: {
    question: "What type is a value read by csv.DictReader before you convert it?",
    options: ["Usually text", "Always an integer", "A Python function"],
    answer: 0,
    feedback: "CSV values are read as strings by default; convert and validate numeric fields.",
  },
  exercise: {
    prompt:
      "Read day,minutes with rows Monday,20 then Tuesday,-1 then Wednesday,0 then Thursday,bad. Skip negative and malformed values. Check that exactly two rows survived and print their total. Assume the header and row widths are valid.",
    hints: [
      "Use StringIO and csv.DictReader.",
      "Track accepted values in a list so zero still counts as a row.",
    ],
    format: "code",
    solution:
      'import csv\nfrom io import StringIO\n\ntext = "day,minutes\\nMonday,20\\nTuesday,-1\\nWednesday,0\\nThursday,bad\\n"\naccepted = []\nfor row in csv.DictReader(StringIO(text)):\n    try:\n        value = int(row["minutes"])\n    except ValueError:\n        continue\n    if value >= 0:\n        accepted.append(value)\nif len(accepted) != 2:\n    raise ValueError("check row policy")\nprint(sum(accepted))',
    output: "20",
    explanation:
      "Monday and Wednesday contribute 20 and 0. Checking the row count catches an implementation that drops zero while accidentally computing the correct sum. The later project adds a warning for each skipped line.",
  },
  sources: [{ label: "Python: CSV files", url: "https://docs.python.org/3/library/csv.html" }],
};

export default lesson;
