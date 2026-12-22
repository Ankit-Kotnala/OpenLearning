import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "cpp-course-first-program",
  "pathSlug": "cpp-programming-foundations",
  "title": "Compile Your First C++ Program",
  "duration": "20–30 min",
  "summary": "Create a source file, compile it, and run the result.",
  "objectives": [
    "Create a source file, compile it, and run the result.",
    "Apply the idea in a small C++ task"
  ],
  "prerequisite": "A C++17 compiler is useful for running the examples; earlier lessons introduce the required concepts.",
  "sections": [
    {
      "heading": "Set up a compiler",
      "body": [
        "Install a toolchain that supports C++17. Save a source file as hello.cpp and run c++ -std=c++17 -Wall -Wextra -Wpedantic hello.cpp -o hello. On a Unix-like system start the result with ./hello; your platform may use a different executable name or command.",
        "A compiler translates source code, while linking combines the necessary definitions into an executable. Read the first diagnostic and check the file and line it identifies."
      ]
    },
    {
      "heading": "Try the program",
      "body": [
        "Predict what this program prints, then compile and run it. The standard header declares the output stream and main is the entry point in a hosted program."
      ],
      "code": {
        "language": "cpp",
        "label": "Complete C++17 program",
        "source": "#include <iostream>\n\nint main() {\n    std::cout << \"Ready to learn C++\\n\";\n}\n",
        "output": "Ready to learn C++"
      }
    },
    {
      "heading": "Project connection",
      "body": [
        "The final project will compile a text-index program from a source file. Record the compiler and command you use so the project can be rebuilt. A successful build is the start of testing, not evidence that every output is correct."
      ]
    }
  ],
  "check": {
    "question": "Which stage combines compiled code with required definitions?",
    "options": [
      "Linking",
      "Editing",
      "Typing a command into a README"
    ],
    "answer": 0,
    "feedback": "Linking combines object code and required definitions to produce an executable."
  },
  "exercise": {
    "prompt": "Change the message and describe how you would verify the new output.",
    "hints": [
      "Save the source file before compiling.",
      "Run the newly built executable."
    ],
    "solution": "Edit and save the source, rebuild with the same command, run the executable, and compare the displayed message with the expected text."
  },
  "sources": [
    {
      "label": "C++ reference",
      "url": "https://en.cppreference.com/w/cpp/language.html"
    }
  ]
};

export default lesson;
