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
        "Use a supported Python 3 release, preferably 3.13 or newer. The core syntax in this course works from 3.10 and later examples label features that require 3.11. Older versions can fall out of support even while they still run these examples.",
        "On Windows use the official Python installer or install manager and try py. On macOS install a current Python 3 from python.org or a trusted package manager. On Linux use your distribution’s Python 3 package. Leave the operating system’s own Python in place. Reopen the terminal after installing and run the command for your system. A result beginning with Python 3 identifies a candidate.",
      ],
      code: {
        language: "shell",
        label: "Run in a terminal",
        source: "python3 --version\n# On Windows, try: py --version",
      },
    },
    {
      heading: "Make the working directory visible",
      body: [
        "Choose a writable folder such as Documents. Open a terminal there. The working directory is the folder where relative paths start. Run these commands one at a time in a macOS or Linux shell or Windows PowerShell. If the folder already exists, inspect its contents first and choose another name for this lab if needed.",
        "Create a plain text file called report.py inside the new folder with your editor. Check the full extension. A file named report.py.txt has a different name. Save before running. Use pwd to see your location and ls to confirm the file is there.",
      ],
      code: {
        language: "shell",
        label: "Terminal commands",
        source: "mkdir reading-lab\ncd reading-lab\npwd\nls",
      },
    },
    {
      heading: "Ask the running program where it is",
      body: [
        "Save this program in report.py. An import makes an existing tool available by name. sys.executable identifies the running Python executable. Path.cwd() reports the process directory. Yours will show paths specific to your computer. The final line should always be Minutes 35.",
        "Run python3 report.py or py report.py. Then use your editor’s Run button and compare the paths. If the two interpreters differ, select the terminal interpreter in the editor before trying to repair a missing package.",
      ],
      code: {
        language: "python",
        label: "report.py · run locally",
        source:
          'import sys\nfrom pathlib import Path\n\nprint(sys.executable)\nprint(Path.cwd())\nprint("Minutes", 20 + 15)',
      },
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
      body: [
        "A command the shell cannot find means Python has yet to start. Check the installation and the command name. A “can’t open file” message means Python started but could not open the path. A traceback pointing into report.py means Python reached your source.",
        "If the old total persists after an edit, add a distinctive line, save and run again. Compare the displayed folder and filename with the editor tab. This experiment distinguishes an unsaved change or second copy from a calculation bug.",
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
    {
      label: "Python setup and usage",
      url: "https://docs.python.org/3/using/index.html",
    },
    {
      label: "Using the Python interpreter",
      url: "https://docs.python.org/3/tutorial/interpreter.html",
    },
  ],
};

export default lesson;
