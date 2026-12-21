import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-classes-basics", pathSlug: "python-and-data-foundations",
  title: "Classes and Objects", duration: "20 min",
  summary: "Group related data and behavior in a small Python class.",
  objectives: ["Create an instance with an initializer", "Read instance attributes", "Define a method that uses object state"],
  prerequisite: "Understand functions, variables, and dictionaries.",
  sections: [
    { heading: "A class describes objects", body: ["A class defines behavior and a way to create objects. Each instance can hold its own data, such as the day and minutes for a reading session.", "Use a class when it makes the program easier to understand; a dictionary can be enough for a small collection of simple records."], code: { language: "python", label: "Create an object", source: 'class Session:\n    def __init__(self, day, minutes):\n        self.day = day\n        self.minutes = minutes\n\nentry = Session("Monday", 20)\nprint(entry.day, entry.minutes)', output: "Monday 20" } },
    { heading: "Add behavior", body: ["A method is a function defined in a class. Python passes the instance as the first argument, conventionally named self, so the method can use that object's attributes.", "A method can return a value for the caller to use. Returning a result keeps calculation separate from the decision to print it."], code: { language: "python", label: "Return a label", source: 'class Session:\n    def __init__(self, day, minutes):\n        self.day = day\n        self.minutes = minutes\n\n    def label(self):\n        return f"{self.day}: {self.minutes} minutes"\n\nprint(Session("Monday", 20).label())', output: "Monday: 20 minutes" } },
    { heading: "Keep state separate", body: ["Assign instance-specific values through self in __init__. If every session needs its own list of notes, create that list in __init__ rather than using one shared mutable class attribute.", "Validation belongs at the boundary where data enters the object. For this project, decide whether an invalid number should raise a useful error or be rejected before construction."] },
    { heading: "Use the simplest model that fits", body: ["Classes are one option for organizing a program, not a requirement for every value. Start with a clear representation and add methods when they clarify responsibilities.", "Test two instances with different values to make sure changing one does not accidentally change the other."] },
  ],
  recap: ["Instances hold their own attributes.", "Methods can use instance data and return results."],
  check: { question: "What does self refer to inside an instance method?", options: ["The current object", "The entire Python interpreter", "A text file"], answer: 0, feedback: "self refers to the instance on which the method was called." },
  exercise: { prompt: "Create a Book class with a title attribute, create one book, and print its title.", hints: ["Define __init__(self, title).", "Assign self.title, then create an instance."], solution: 'class Book:\n    def __init__(self, title):\n        self.title = title\n\nbook = Book("The River")\nprint(book.title)  # The River' },
  sources: [{ label: "Python: classes", url: "https://docs.python.org/3/tutorial/classes.html" }],
};
export default lesson;
