import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-dictionaries",
  pathSlug: "python-and-data-foundations",
  title: "Tuples and Dictionary Lookups",
  duration: "30 min",
  summary:
    "Turn a sequence of pairs into a report while preserving zero values and tracking repeated titles.",
  objectives: [
    "Unpack fixed and variable length records",
    "Choose dictionary keys and distinguish missing values",
    "Count repeated events with a dictionary",
  ],
  prerequisite: "You can loop over a list and select elements by position.",
  sections: [
    {
      heading: "Use a tuple",
      body: [
        "A tuple is an ordered collection whose items cannot be reassigned in place. It is useful for a small fixed group, such as coordinates. A tuple can still contain a mutable object.",
        "A one-item tuple needs a trailing comma, as in (3,).",
      ],
      code: {
        language: "python",
        label: "Unpack a tuple",
        source: "location = (28.61, 77.21)\nlatitude, longitude = location\nprint(latitude, longitude)",
      },
    },
    {
      heading: "Unpack a record by shape",
      body: [
        "Commas create tuples. Parentheses make the grouping easy to read. Unpacking assigns one position to each target. Without a star, too many or too few items raise ValueError. A single starred target collects the remaining items into a list, including an empty list when nothing remains.",
        "The tuple below fixes the positions of the name and the list. It still holds a reference to a mutable list. Updating that list works. Assigning a replacement directly to record[1] would raise TypeError.",
      ],
      code: {
        language: "python",
        label: "Unpack without copying the inner list",
        source:
          'record = ("River", [10, 15])\ntitle, sessions = record\nsessions.append(5)\nfirst, *rest = sessions\nprint(title, first, rest)\nprint(record)',
        output: "River 10 [15, 5]\n('River', [10, 15, 5])",
      },
    },
    {
      heading: "Store a record",
      body: [
        "A dictionary maps unique keys to values. Keys let you describe the meaning of each value, such as the name and number of visitors for a park.",
        "Use a key in square brackets to read or update its value. Reading a missing key this way raises KeyError.",
      ],
      code: {
        language: "python",
        label: "A dictionary",
        source:
          'park = {"name": "Oak", "visitors": 42}\nprint(park["name"])\npark["visitors"] = 45\nprint(park["visitors"])',
      },
    },
    {
      notes: [
        {
          type: "tip",
          title: "Practical tip",
          text: "Use get() when a missing key has a meaningful fallback; use direct indexing when a missing key should be treated as an error.",
        },
      ],
      heading: "Handle a missing key",
      body: [
        "get() returns a default when a key is absent; without a supplied default, that value is None. Check whether a key is present when a missing value needs a different action.",
        "Do not assume that a returned value is present merely because it is truthy: zero and empty strings can be valid values.",
      ],
      code: {
        language: "python",
        label: "Use a default",
        source: 'park = {"name": "Oak"}\nvisitors = park.get("visitors", 0)\nprint(visitors)  # 0',
      },
    },
    {
      heading: "Choose a key with stable meaning",
      body: [
        "Dictionary lookup uses a hash value to locate candidate keys and equality to distinguish them. A hashable key has a stable hash over its lifetime, and equal keys must have equal hashes. Strings and integers work. A tuple works when each member is hashable. A list cannot serve as a key.",
        "A second assignment to an equal key replaces the prior value. Even True and 1 can identify the same entry. Use a consistent type and decide whether a title alone uniquely identifies an event. A pair of title and day can represent a more specific key.",
      ],
      code: {
        language: "python",
        label: "Compound keys",
        source:
          'minutes = {("River", "Mon"): 15}\nminutes[("River", "Tue")] = 0\nprint(("River", "Tue") in minutes)\nprint(minutes.get(("River", "Wed")))\nprint(len({True: "first", 1: "second"}))',
        output: "True\nNone\n1",
      },
    },
    {
      heading: "Visit keys and values",
      body: [
        "items() provides key-value pairs that can be unpacked in a loop. Dictionary insertion order is preserved, but use keys rather than relying on position to find a value.",
      ],
      code: {
        language: "python",
        label: "Iterate over a record",
        source:
          'park = {"name": "Oak", "visitors": 42}\nfor key, value in park.items():\n    print(key, value)',
      },
    },
    {
      heading: "Accumulate without losing duplicates",
      body: [
        "Unpack each pair at the top of the loop. On a first visit get supplies zero without inserting it. The assignment stores the new sum. On a later visit the previous sum becomes the starting point. A zero-minute entry still creates a key.",
        "Keys keep insertion order. Overwriting a value leaves its position unchanged. The objects returned by keys(), values() and items() are live views, so they can reflect later changes. Take list(totals) first if you need a fixed list of keys while deleting entries. pop(key, default) removes a key and gives back its previous value or the default.",
      ],
      code: {
        language: "python",
        label: "Track a live view",
        source:
          'totals = {}\nkeys = totals.keys()\nfor title, minutes in [("B", 7), ("A", 0), ("B", 3)]:\n    totals[title] = totals.get(title, 0) + minutes\nprint(list(keys))\nprint(totals.pop("B"), totals)',
        output: "['B', 'A']\n10 {'A': 0}",
      },
    },
  ],
  recap: [
    "Dictionaries map keys to values; get can supply a fallback for a missing key.",
    "Tuples are ordered collections with fixed outer elements.",
  ],
  check: {
    question: "What happens when a missing dictionary key is accessed with square brackets?",
    options: ["Python raises KeyError", "Python always returns zero", "Python creates the key"],
    answer: 0,
    feedback: "Square-bracket access raises KeyError for an absent key; get() can provide a default.",
  },
  exercise: {
    prompt:
      'Count visits in [("Mon", 0), ("Tue", 5), ("Mon", 7)] by day. Print counts in first-seen order and then print whether Wed occurred.',
    hints: [
      "The first position is the key. The second does not affect a visit count.",
      "Each occurrence adds one, even if it lasted zero minutes.",
    ],
    format: "code",
    solution:
      'visits = {}\nfor day, minutes in [("Mon", 0), ("Tue", 5), ("Mon", 7)]:\n    visits[day] = visits.get(day, 0) + 1\nfor day, count in visits.items():\n    print(day, count)\nprint("Wed" in visits)',
    output: "Mon 2\nTue 1\nFalse",
    explanation:
      "The first Monday creates a count of one. The second updates the same key to two without moving it. A membership check leaves the dictionary unchanged.",
  },
  sources: [
    {
      label: "Python: dictionaries",
      url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    },
    {
      label: "Python: tuples",
      url: "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences",
    },
  ],
};

export default lesson;
