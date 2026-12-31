import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-classes-basics",
  pathSlug: "python-and-data-foundations",
  title: "Classes, Instances and Methods",
  duration: "35 min",
  summary:
    "Build objects that manage their own reading history and check how methods receive the current instance.",
  objectives: [
    "Construct an instance and trace method binding",
    "Separate instance data from shared class attributes",
    "Protect a state change with validation",
  ],
  prerequisite: "You can define functions, initialize lists and raise ValueError.",
  sections: [
    {
      heading: "A class describes objects",
      body: [
        "A class defines behavior and a way to create objects. Each instance can hold its own data, such as the day and minutes for a reading session.",
        "Use a class when it makes the program easier to understand; a dictionary can be enough for a small collection of simple records.",
      ],
      code: {
        language: "python",
        label: "Create an object",
        source:
          'class Session:\n    def __init__(self, day, minutes):\n        self.day = day\n        self.minutes = minutes\n\nentry = Session("Monday", 20)\nprint(entry.day, entry.minutes)',
        output: "Monday 20",
      },
    },
    {
      heading: "Add behavior",
      body: [
        "A method is a function defined in a class. Python passes the instance as the first argument, conventionally named self, so the method can use that object's attributes.",
        "A method can return a value for the caller to use. Returning a result keeps calculation separate from the decision to print it.",
      ],
      code: {
        language: "python",
        label: "Return a label",
        source:
          'class Session:\n    def __init__(self, day, minutes):\n        self.day = day\n        self.minutes = minutes\n\n    def label(self):\n        return f"{self.day}: {self.minutes} minutes"\n\nprint(Session("Monday", 20).label())',
        output: "Monday: 20 minutes",
      },
    },
    {
      heading: "Follow a bound method",
      body: [
        "A class statement creates a type. Calling that type normally creates an instance and calls __init__ to set its attributes. The initializer must return None.",
      ],
      code: {
        language: "python",
        label: "Bind now and call later",
        source:
          "class Log:\n    def __init__(self):\n        self.entries = []\n\n    def add(self, minutes):\n        self.entries.append(minutes)\n\nfirst = Log()\nsecond = Log()\nrecord = first.add\nrecord(10)\nLog.add(second, 3)\nprint(first.entries, second.entries)",
        output: "[10] [3]",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Create two `Log` instances. Each initializer makes a separate list.",
            "Read `first.add` and save it in `record`. This bound method remembers which instance to use as `self`.",
            "Call `record(10)` later. It still targets the first log.",
            "Compare `Log.add(second, 3)`. Calling through the class requires an explicit instance. Check that the two lists contain different values.",
          ],
        },
      ],
    },
    {
      heading: "Keep state separate",
      body: [
        "Assign instance-specific values through self in __init__. If every session needs its own list of notes, create that list in __init__ rather than using one shared mutable class attribute.",
        "Validation belongs at the boundary where data enters the object. For this project, decide whether an invalid number should raise a useful error or be rejected before construction.",
      ],
    },
    {
      heading: "Find a shared attribute",
      body: [
        "For a plain attribute, Python can find a class value when an instance lacks its own. Compare an assignment with a mutation.",
      ],
      code: {
        language: "python",
        label: "An intentionally shared list",
        source:
          'class Reader:\n    unit = "pages"\n    history = []\n\na = Reader()\nb = Reader()\na.unit = "minutes"\na.history.append(5)\nprint(a.unit, b.unit)\nprint(a.history is b.history, b.history)',
        output: "minutes pages\nTrue [5]",
      },
      notes: [
        {
          type: "bullets",
          items: [
            '`a.unit = "minutes"` creates an instance attribute that hides the class default. The second reader still sees `"pages"`.',
            "`a.history.append(5)` changes the shared class list. Check `a.history is b.history` before editing either reader.",
            "Keep common constants or defaults on the class. Create each reader’s history on `self` in the initializer.",
          ],
        },
      ],
    },
    {
      heading: "Keep an update all or nothing",
      body: [
        "An invariant is a rule that holds between operations. Here the daily total must stay between 0 and 60. The leading underscore in _total marks an attribute for internal use.",
      ],
      code: {
        language: "python",
        label: "A rejected update preserves the previous state",
        source:
          'class Day:\n    def __init__(self):\n        self._total = 0\n\n    def add(self, minutes):\n        if type(minutes) is not int or not 0 <= minutes <= 60 - self._total:\n            raise ValueError("invalid duration")\n        self._total += minutes\n        return self._total\n\nday = Day()\nday.add(50)\ntry:\n    day.add(11)\nexcept ValueError:\n    print(day.add(10))',
        output: "60",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Add 50 minutes. Ten minutes remain available.",
            "Try to add 11. Check the type and remaining allowance before changing the total. Raising after the assignment would leave invalid state even if the caller caught the error.",
            "Add 10 after catching the error. A result of 60 confirms that the failed update left the earlier 50 intact.",
          ],
        },
      ],
    },
    {
      heading: "Use the simplest model that fits",
      body: [
        "Classes are one option for organizing a program, not a requirement for every value. Start with a clear representation and add methods when they clarify responsibilities.",
        "Test two instances with different values to make sure changing one does not accidentally change the other.",
      ],
    },
  ],
  recap: ["Instances hold their own attributes.", "Methods can use instance data and return results."],
  check: {
    question: "What does self refer to inside an instance method?",
    options: ["The current object", "The entire Python interpreter", "A text file"],
    answer: 0,
    feedback: "self refers to the instance on which the method was called.",
  },
  exercise: {
    prompt:
      "Create a Book with title and a fresh list of notes. Add a method that rejects blank notes and trims accepted ones. Add a note to the first of two books. Print the first title only if the first has one clean note and the second still has no notes.",
    hints: ["Initialize the notes list inside __init__.", "Test the stripped value before appending it."],
    format: "code",
    solution:
      'class Book:\n    def __init__(self, title):\n        self.title = title\n        self.notes = []\n\n    def add_note(self, text):\n        clean = text.strip()\n        if not clean:\n            raise ValueError("blank note")\n        self.notes.append(clean)\n\nfirst = Book("The River")\nsecond = Book("Hill")\nfirst.add_note(" clear ")\nif first.notes == ["clear"] and second.notes == []:\n    print(first.title)',
    output: "The River",
    explanation:
      "Putting notes on the class would make the final condition false. Try adding a whitespace-only note and confirm the exception occurs before any append.",
  },
  sources: [{ label: "Python: classes", url: "https://docs.python.org/3/tutorial/classes.html" }],
};

export default lesson;
