import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "python-setup-and-running",
  pathSlug: "python-and-data-foundations",
  title: "Set Up a Local Python Workspace",
  duration: "25 min",
  summary:
    "Set up a local workspace, run the same saved file from two places and isolate common setup mistakes.",
  objectives: [
    "Identify the interpreter your terminal and editor use",
    "Run a script from two working directories",
    "Diagnose a missing command, missing file or stale result",
  ],
  prerequisite:
    "You have run a print call. For this lab use a computer where you can create a folder and install software.",
  sections: [
    {
      heading: "Choose an interpreter",
      body: [
        "Use a supported Python 3 release, preferably 3.13 or newer. The core syntax here works from 3.10. Later examples flag features that require 3.11. Older versions can lose support even while the examples still run.",
        "Leave the operating system’s own Python in place. After installing, reopen the terminal and check for a result beginning with Python 3.",
      ],
      code: {
        language: "shell",
        label: "Run in a terminal",
        source: "python3 --version\n# On Windows, try: py --version",
      },
      notes: [
        {
          type: "bullets",
          items: [
            "On Windows, use the official Python installer or install manager. Run `py --version`.",
            "On macOS, install Python 3 from python.org or a trusted package manager. Run `python3 --version`.",
            "On Linux, use your distribution’s Python 3 package. Run `python3 --version`.",
          ],
        },
      ],
    },
    {
      heading: "Make the working directory visible",
      body: [
        "The working directory is the folder where relative paths start. Open a terminal in a writable folder such as Documents. Use a macOS or Linux shell or Windows PowerShell.",
      ],
      code: {
        language: "shell",
        label: "Terminal commands",
        source: "mkdir reading-lab\ncd reading-lab\npwd\nls",
      },
      notes: [
        {
          type: "steps",
          items: [
            "Create a folder with `mkdir reading-lab`. If it already exists, inspect it first and choose another name if needed.",
            "Enter it with `cd reading-lab`. Use `pwd` to see your location.",
            "In your editor, save a plain text file named `report.py` inside that folder.",
            "Run `ls` to check the full name. If you see `report.py.txt`, correct the extension before continuing.",
          ],
        },
      ],
    },
    {
      heading: "Ask the running program where it is",
      body: [
        "Save the example below in report.py. An import makes an existing tool available by name. The paths will depend on your computer. The last line should always be Minutes 35.",
      ],
      code: {
        language: "python",
        label: "report.py · run locally",
        source:
          'import sys\nfrom pathlib import Path\n\nprint(sys.executable)\nprint(Path.cwd())\nprint("Minutes", 20 + 15)',
      },
      notes: [
        {
          type: "steps",
          items: [
            "Run `python3 report.py` or `py report.py` in your terminal.",
            "Read the first two lines. `sys.executable` identifies the running interpreter. `Path.cwd()` reports the process directory.",
            "Use your editor’s Run button. Compare both paths with the terminal results. If the interpreters differ, select the terminal interpreter in your editor before troubleshooting missing packages.",
          ],
        },
      ],
    },
    {
      heading: "Run the same file from outside its folder",
      body: [
        "Move one directory up and supply a path to the script. On Windows replace python3 with py. The last line stays the same. The directory printed by the program changes because the shell started Python elsewhere. Later this explains why a program can find its own code yet fail to find a data file.",
        'If the path has spaces, quote the whole argument, for example python3 "reading lab/report.py". Starting a new run creates fresh program state. An interactive prompt instead keeps earlier definitions until you exit it.',
      ],
      code: {
        language: "shell",
        label: "Change only the launch directory",
        source: "cd ..\npython3 reading-lab/report.py\ncd reading-lab",
      },
    },
    {
      heading: "Diagnose one layer at a time",
      body: ["Use the earliest message to identify how far the program got."],
      notes: [
        {
          type: "bullets",
          items: [
            "Command not found means Python hasn’t started. Check the installation and the command name.",
            "“Can’t open file” means Python started. Check the path to `report.py` and your working directory.",
            "A traceback inside `report.py` means Python reached your source. Inspect the line it identifies.",
            "An old total after an edit may mean an unsaved change or a second copy. Add a distinctive line, save, run again and compare the folder and filename with the editor tab.",
          ],
        },
      ],
    },
  ],
  recap: [
    "Check the interpreter path and the launch directory independently.",
    "A relative file path begins at the current working directory.",
    "Save the file and repeat the same command to confirm a repair.",
  ],
  check: {
    question: "Python reports that it cannot open report.py. What should you inspect first?",
    options: ["The arithmetic in the file", "The current folder and file extension", "The value of print"],
    answer: 1,
    feedback: "The interpreter has started. It must locate your source file before any calculation can run.",
  },
  exercise: {
    prompt:
      "Save the solution you design as check.py in reading-lab. Make it print whether report.py exists in the working directory. Run check.py first inside reading-lab and then from its parent. Assume the parent contains no report.py.",
    hints: [
      'Use Path("report.py").is_file() to ask about a relative path.',
      "From the parent run python3 reading-lab/check.py or py reading-lab/check.py.",
    ],
    format: "local",
    solution: 'from pathlib import Path\n\nprint(Path("report.py").is_file())',
    output: "True",
    explanation:
      "The first run prints True. After cd .. the second run prints False because the working directory changed. The path to check.py only selects which script to execute.",
  },
  sources: [
    { label: "Python setup and usage", url: "https://docs.python.org/3/using/index.html" },
    { label: "Using the Python interpreter", url: "https://docs.python.org/3/tutorial/interpreter.html" },
  ],
};

export default lesson;
