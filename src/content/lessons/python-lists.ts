import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-lists",
  pathSlug: "python-and-data-foundations",
  title: "Lists, Slices and Mutation",
  duration: "25 min",
  summary: "Build a reading queue, edit it in place and preserve a snapshot before making changes.",
  objectives: [
    "Select individual elements and slices",
    "Choose between append, extend, insert, pop and remove",
    "Predict changes through shared references",
  ],
  prerequisite: "You can index a string and test whether a value is present.",
  sections: [
    {
      heading: "Create and access a list",
      body: [
        "A list is an ordered, mutable collection. Use square brackets to create one and zero-based indexes to access its items. A negative index counts from the end.",
        "Accessing an index that does not exist raises IndexError. Check the length when the list may be empty.",
      ],
      code: {
        language: "python",
        label: "Read items",
        source:
          'topics = ["Python", "SQL", "Git"]\nprint(topics[0])   # Python\nprint(topics[-1])  # Git\nprint(len(topics))',
        output: "Python\nGit\n3",
      },
    },
    {
      notes: [
        {
          type: "bullets",
          items: [
            '`append("Git")` adds one item at the end and returns `None`.',
            '`remove("SQL")` removes the first equal value. If it’s missing, Python raises `ValueError`.',
            "`pop(index)` removes the item at a position and returns it. Leave out the index for the last item.",
          ],
        },
        {
          type: "interview",
          title: "Interview insight",
          text: "What happens when two names refer to one list? Mutating that list through either name is visible through the other; assigning a new list is different.",
        },
      ],
      heading: "Change a list",
      body: ["These methods change the existing list. Choose one based on what you know about the item."],
      code: {
        language: "python",
        label: "Update items",
        source:
          'topics = ["Python", "SQL"]\ntopics.append("Git")\ntopics.remove("SQL")\nprint(topics)  # [\'Python\', \'Git\']',
        output: "['Python', 'Git']",
      },
    },
    {
      heading: "Add one item or many",
      body: ["Start with a queue containing only SQL. Predict the length after each change."],
      code: {
        language: "python",
        label: "Change a queue",
        source:
          'queue = ["SQL"]\nresult = queue.append("Python")\nqueue.extend(["Git", "Web"])\nqueue.insert(0, "Setup")\nprint(result, queue)\nprint(queue.pop(0), queue)',
        output: "None ['Setup', 'SQL', 'Python', 'Git', 'Web']\nSetup ['SQL', 'Python', 'Git', 'Web']",
      },
      notes: [
        {
          type: "steps",
          items: [
            '`append("Python")` puts the whole string in one slot. Save its return value separately. Assigning `None` back to `queue` would lose your reference to the list.',
            '`extend(["Git", "Web"])` adds two items. Passing a single string to `extend` would add its characters one at a time.',
            '`insert(0, "Setup")` shifts the four existing items right and puts Setup first.',
            "`pop(0)` takes Setup back out. If an empty queue is possible, check `if queue:` first to avoid `IndexError`.",
          ],
        },
      ],
    },
    {
      heading: "Take a slice",
      body: [
        "A slice uses a start and an excluded stop position. topics[0:2] contains the first two elements. A full slice topics[:] creates a new, shallow list.",
        "A shallow copy contains references to the same nested objects. Simply assigning another name to the original list does not create a copy.",
      ],
      code: {
        language: "python",
        label: "Copy a list",
        source:
          'topics = ["Python", "SQL", "Git"]\nfirst_two = topics[:2]\ncopy = topics[:]\ncopy.append("HTML")\nprint(first_two)\nprint(topics)',
        output: "['Python', 'SQL']\n['Python', 'SQL', 'Git']",
      },
    },
    {
      heading: "Replace a span and keep the outer object",
      body: [
        "A slice on the left of an assignment replaces the selected part. A replacement of a different length shifts the rest. An empty replacement deletes the span. With a step other than one, the number of replacements must match the number of selected slots.",
      ],
      code: {
        language: "python",
        label: "Watch the original reference",
        source:
          "days = [10, 0, 0, 15]\noriginal = days\ndays[1:3] = [7]\nprint(original)\ndays = days[:2]\nprint(days, original)",
        output: "[10, 7, 15]\n[10, 7] [10, 7, 15]",
      },
      notes: [
        {
          type: "steps",
          items: [
            "`original = days` gives the list a second name.",
            "`days[1:3] = [7]` replaces two slots with one. The same list survives, so `original` also shows `[10, 7, 15]`.",
            "`days = days[:2]` gives only `days` a new outer list. Which name still shows the final 15?",
            "Try `original = days[:]` on the second line to preserve the first version.",
          ],
        },
      ],
    },
    {
      heading: "Look one level deeper",
      body: [
        "Multiplying a list repeats references. Count how many distinct lists are on the page after each construction.",
      ],
      code: {
        language: "python",
        label: "A surprising repeated row",
        source:
          "shared = [[]] * 2\nshared[0].append(5)\nprint(shared)\nseparate = [[], []]\nseparate[0].append(5)\nprint(separate)",
        output: "[[5], [5]]\n[[5], []]",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "`[[]] * 2` creates two list objects in the result. Both slots in the outer list point to the same inner list. Appending to one row changes both views.",
            "`[[], []]` creates three list objects. Each row has its own list, so the second stays empty. Later you’ll use a loop to create as many independent rows as you need.",
            "A copy of the outer list alone would keep its references to the original rows.",
          ],
        },
      ],
    },
  ],
  recap: [
    "Lists are ordered and mutable; indexes start at zero.",
    "Slices create a new outer list, and iteration visits its elements.",
  ],
  check: {
    question: "What does a.append([2, 3]) do when a starts as [1]?",
    options: ["Creates [1, 2, 3]", "Creates [1, [2, 3]] in place", "Returns the updated list"],
    answer: 1,
    feedback: "append uses one slot for its entire argument. extend would add two separate items.",
  },
  exercise: {
    prompt:
      'Start with ["SQL", "Git", "Web"]. Keep a snapshot, replace Git with Python and Data, then remove and print the last item. Print both lists to check the change.',
    hints: [
      "A shallow copy is enough for a flat list of strings.",
      "Replace [1:2] and save the return value from pop().",
    ],
    format: "code",
    solution:
      'queue = ["SQL", "Git", "Web"]\nbefore = queue.copy()\nqueue[1:2] = ["Python", "Data"]\nprint(queue.pop())\nprint(before)\nprint(queue)',
    output: "Web\n['SQL', 'Git', 'Web']\n['SQL', 'Python', 'Data']",
    explanation:
      "The slice covers just index 1. The two replacement strings grow the queue by one. Removing the final item restores the old length while the snapshot keeps its original contents.",
  },
  sources: [
    { label: "Python: lists", url: "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists" },
  ],
};

export default lesson;
