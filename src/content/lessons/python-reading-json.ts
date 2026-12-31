import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-reading-json",
  pathSlug: "python-and-data-foundations",
  title: "Reading and Writing JSON",
  duration: "35 min",
  summary: "Read nested JSON, choose a strict decoding policy and check how values change when exported.",
  objectives: [
    "Trace JSON types into Python values",
    "Distinguish a missing key, null, zero and false",
    "Reject duplicate fields and nonstandard constants",
  ],
  prerequisite: "You can validate a dictionary, iterate over lists and distinguish text from bytes.",
  sections: [
    {
      heading: "Decode JSON",
      body: [
        "JSON is a text format used for structured data. json.loads() decodes a JSON string into Python values: an array becomes a list, an object becomes a dictionary, and null becomes None.",
        "JSON text has its own syntax. For example, object keys use double quotes, even when the Python string containing the JSON uses single quotes.",
      ],
      code: {
        language: "python",
        label: "Decode a reading record",
        source:
          'import json\n\ntext = \'{"day": "Monday", "minutes": 20}\'\nrecord = json.loads(text)\nprint(record["day"])\nprint(record["minutes"] + 5)',
        output: "Monday\n25",
      },
    },
    {
      heading: "Encode values",
      body: [
        "json.dumps() produces JSON text from supported Python values. Use json.load() and json.dump() with an open file when reading or writing directly to a file.",
        "Choose file paths and write modes deliberately. Opening a file in write mode can replace existing data.",
      ],
      code: {
        language: "python",
        label: "Encode a record",
        source:
          'import json\n\nrecord = {"day": "Monday", "minutes": 20}\ntext = json.dumps(record)\nprint(json.loads(text)["minutes"])',
        output: "20",
      },
    },
    {
      heading: "Predict what survives a round trip",
      body: [
        "A JSON document can be an object, an array or a single value such as a string or number. Check its root before indexing. Predict why this example prints False after a round trip.",
      ],
      code: {
        language: "python",
        label: "Find the changed type",
        source:
          'import json\n\ndata = {"title": "Café", "visits": (0, 5), "note": None}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text) == data)',
        output: '{"title": "Café", "visits": [0, 5], "note": null}\nFalse',
      },
      notes: [
        {
          type: "bullets",
          items: [
            'Objects become dictionaries. Integer keys become strings during encoding, so `1` and `"1"` can collide. Start with string keys.',
            "Arrays become lists. The original tuple `(0, 5)` comes back as `[0, 5]`.",
            "`true` and `false` become booleans, `null` becomes `None` and numbers usually become `int` or `float`.",
            "`ensure_ascii=False` keeps Unicode characters visible in the returned text. Choose UTF-8 separately when saving the file.",
          ],
        },
      ],
    },
    {
      heading: "Validate the data",
      body: [
        "Successful decoding proves the JSON syntax was accepted, not that the result is the shape your program expects. Check that a record is a dictionary and contains the fields your program needs.",
        "For a non-negative whole-number field, check its type and range. bool is a subclass of int in Python, so type(value) is int excludes True and False when they are not valid counts.",
      ],
      code: {
        language: "python",
        label: "Validate a count",
        source:
          'record = {"minutes": -1}\nvalue = record.get("minutes")\nif type(value) is int and value >= 0:\n    print("Valid")\nelse:\n    print("Invalid")',
        output: "Invalid",
      },
    },
    {
      heading: "Handle errors",
      body: [
        "json.loads() raises json.JSONDecodeError for invalid JSON. Catch it at a boundary where you can tell the user what went wrong; do not silently treat bad data as an empty dataset.",
        "Test a valid record, malformed JSON, a missing field, a negative number, and a boolean before relying on input from a file or service.",
      ],
    },
    {
      heading: "Distinguish absence from a supplied value",
      body: [
        "A truth test would collapse all four cases below. For nested data, check the root object, the sessions array and then each record. That order lets you locate an unexpected change in the input.",
      ],
      code: {
        language: "python",
        label: "Four false-looking cases",
        source:
          'import json\n\nrows = json.loads(\'[{}, {"m": null}, {"m": false}, {"m": 0}]\')\nfor row in rows:\n    if "m" not in row:\n        print("absent")\n    else:\n        print(type(row["m"]).__name__, row["m"])',
        output: "absent\nNoneType None\nbool False\nint 0",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "`{}` has no minutes key. Test membership before reading.",
            '`{"m": null}` supplies a value that decodes to `None`.',
            '`{"m": false}` supplies a Boolean flag. An exact integer check rejects it.',
            '`{"m": 0}` records a valid zero. Keep it in the report.',
          ],
        },
      ],
    },
    {
      heading: "Check pairs before keys disappear",
      body: [
        "Default decoding keeps the last value for a repeated object name. To catch loss of information, decide what to check before, during and after decoding.",
      ],
      code: {
        language: "python",
        label: "Tighten decoder defaults",
        source:
          'import json\n\ndef unique(pairs):\n    row = {}\n    for key, value in pairs:\n        if key in row:\n            raise ValueError("duplicate key")\n        row[key] = value\n    return row\n\ndef reject(token):\n    raise ValueError("nonstandard number")\n\nfor text in [\'{"m": 1, "m": 2}\', \'{"m": NaN}\', \'{"m": 0}\']:\n    try:\n        print(json.loads(text, object_pairs_hook=unique, parse_constant=reject))\n    except ValueError as error:\n        print(error)',
        output: "duplicate key\nnonstandard number\n{'m': 0}",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Bound the size of untrusted input before decoding.",
            "Pass `object_pairs_hook=unique` to inspect the ordered pairs before they become a dictionary. Reject the second occurrence of a name.",
            "Use `parse_constant` to reject extensions such as `NaN` and `Infinity`.",
            "Validate types and domain rules on the result. A large exponent can still produce an infinite float, so check finiteness separately. Use `allow_nan=False` when exporting.",
          ],
        },
      ],
    },
  ],
  recap: [
    "JSON decoding returns Python values, which still need validation.",
    "Use loads and dumps for text; use load and dump with files.",
  ],
  check: {
    question: "Does valid JSON guarantee a minutes field is a non-negative integer?",
    options: [
      "No; check the field and its value",
      "Yes; the JSON parser checks the application rule",
      "Only if it is printed",
    ],
    answer: 0,
    feedback:
      "The JSON parser checks syntax. Your program must validate the expected fields, types, and ranges.",
  },
  exercise: {
    prompt:
      'Decode {"sessions":[{"minutes":0},{"minutes":15}]}. Require an object containing a list, then require a nonnegative integer minutes field on every record. Print the total only after validating the full list. Try replacing 0 with false.',
    hints: [
      "Validate one level at a time.",
      "Use type(value) is int to exclude booleans. Number the rows for diagnostics.",
    ],
    format: "code",
    solution:
      'import json\n\ndata = json.loads(\'{"sessions":[{"minutes":0},{"minutes":15}]}\')\nif not isinstance(data, dict) or not isinstance(data.get("sessions"), list):\n    raise ValueError("expected sessions array")\ntotal = 0\nfor index, row in enumerate(data["sessions"], 1):\n    value = row.get("minutes") if isinstance(row, dict) else None\n    if type(value) is not int or value < 0:\n        raise ValueError(f"invalid row {index}")\n    total += value\nprint(total)',
    output: "15",
    explanation:
      "The alternate fixture raises ValueError for row 1. A later error would also prevent the final print. An empty sessions array reaches it with the initial zero.",
  },
  sources: [
    { label: "Python: JSON encoding and decoding", url: "https://docs.python.org/3/library/json.html" },
  ],
};

export default lesson;
