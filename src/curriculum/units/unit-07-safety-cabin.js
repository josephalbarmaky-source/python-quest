const levels = [
  {
    id: 31,
    slug: "catch-an-error",
    unitId: 7,
    kind: "lesson",
    title: "Catch an Error",
    objective: "Catch `ZeroDivisionError` with a targeted `try`/`except`.",
    permittedThroughLevel: 31,
    introducedConcepts: ["C_TRY_EXCEPT", "C_ZERO_DIVISION_ERROR"],
    lesson: {
      what: "Code in `try` runs normally. If the named error happens, its `except` block runs instead of ending the program.",
      why: "Targeted handling lets a program recover from expected problems.",
      example: {
        code: 'try:\n    print(8 / 0)\nexcept ZeroDivisionError:\n    print("blocked")',
        stdout: "blocked",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Handle division by zero while preserving normal division.",
      constraints: [
        "Require a `Try` with an except handler specifically for `ZeroDivisionError`.",
        "Visible `0` -> `Cannot divide`; hidden `2` -> `5.0` and `5` -> `2.0`.",
      ],
      starter: {
        kind: "inline",
        code: "number = int(input())\n\n# Try to print 10 / number.\n# Catch only ZeroDivisionError and print Cannot divide.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-31",
      hints: [
        "Put the risky division inside `try`.",
        "Name the exact error after `except`.",
        "The handler heading is `except ZeroDivisionError:`.",
      ],
      feedback: {
        "bare-except": "Catch only the error this mission expects.",
        "division-outside-try":
          "The risky line must be inside the protected block.",
      },
      success: "The error was caught without losing the normal path.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 32,
    slug: "validate-text",
    unitId: 7,
    kind: "lesson",
    title: "Validate Text",
    objective: "Convert text safely and return a fallback on `ValueError`.",
    permittedThroughLevel: 32,
    introducedConcepts: ["C_VALUE_ERROR"],
    lesson: {
      what: "`int()` raises `ValueError` when text is not a whole number. A small conversion function can return a clear fallback.",
      why: "User-supplied text is not always valid, so robust programs check it.",
      example: {
        code: 'def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\nprint(parse("bad"))',
        stdout: "0",
        explanation:
          "It shows the invalid conversion taking the targeted fallback path.",
      },
    },
    challenge: {
      brief: "Implement the targeted conversion function.",
      constraints: [
        "Require `Try`, `int(text)`, handler for `ValueError`, and returns on both paths.",
        'Visible `12\n-1`; hidden calls `"7" -> 7`, `"oops" -> -1`, and `"-3" -> -3`.',
      ],
      starter: {
        kind: "inline",
        code: 'def to_number(text):\n    # Return int(text), or -1 when conversion fails.\n    pass\n\nprint(to_number("12"))\nprint(to_number("bad"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-32",
      hints: [
        "Try returning the conversion directly.",
        "Only failed conversion should reach except.",
        "The except branch returns `-1`.",
      ],
      feedback: {
        "treating-negative-text-as-invalid":
          '`int("-3")` is valid and should return -3.',
        "bare-except": "Catch `ValueError` specifically.",
      },
      success: "Unexpected text now has a safe path.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 33,
    slug: "write-a-file",
    unitId: 7,
    kind: "lesson",
    title: "Write a File",
    objective: 'Write text to a virtual file with `with open(..., "w")`.',
    permittedThroughLevel: 33,
    introducedConcepts: ["C_WITH_OPEN_WRITE"],
    lesson: {
      what: '`open(name, "w")` creates or replaces a text file in this mission\'s virtual folder. A `with` block closes it automatically.',
      why: "Files let a program produce data that can be read later.",
      example: {
        code: 'with open("note.txt", "w") as file:\n    file.write("ready\\n")\nprint("saved")',
        stdout: "saved",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Create `route.txt` with exact content `north\\neast\\ncamp\\n`, then print `saved`.",
      constraints: [
        'Require `With`, allowed `open("route.txt", "w")`, and at least one write.',
        "Visible stdout `saved`; file exists with exact bytes.",
        "Absolute paths and traversal fail before execution.",
      ],
      starter: {
        kind: "inline",
        code: "# Write north, east, and camp on separate lines in route.txt.\n# Then print saved.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-33",
      hints: [
        "Open the exact relative filename in write mode.",
        "Newlines inside text are written as `\\n`.",
        'One valid write is `file.write("north\\neast\\ncamp\\n")`.',
      ],
      feedback: {
        "missing-final-newline": "The file needs a newline after camp.",
        "printing-content-instead-of-writing":
          "The grader checks the virtual file itself.",
      },
      success: "The route is saved inside the mission workspace.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 34,
    slug: "read-a-file",
    unitId: 7,
    kind: "lesson",
    title: "Read a File",
    objective:
      "Read lines from a seeded virtual file, strip newlines, convert, and accumulate.",
    permittedThroughLevel: 34,
    introducedConcepts: ["C_FILE_READ", "C_STRIP"],
    lesson: {
      what: "A file opened for reading can be looped over one line at a time. `strip()` removes the line ending before conversion.",
      why: "Reading turns saved text back into data a program can use.",
      example: {
        code: 'with open("names.txt") as file:\n    for line in file:\n        print(line.strip())',
        stdout: "Mira\nSol",
        explanation: "It shows line endings being removed before output.",
      },
    },
    challenge: {
      brief: "Sum every number in the provided file.",
      constraints: [
        "Require read-mode `With`, loop over file, `strip`, `int`, and accumulator.",
        "Visible file `4\\n7\\n` -> `11`; hidden `1\\n2\\n3\\n` -> `6` and `10\\n` -> `10`.",
      ],
      starter: {
        kind: "inline",
        code: "total = 0\n\n# Open scores.txt for reading.\n# Add each stripped integer line to total.\n# Print total after reading.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-34",
      hints: [
        "The test harness creates `scores.txt` before your code runs.",
        "Convert `line.strip()` with `int()`.",
        "Add inside the loop, print after the with block.",
      ],
      feedback: {
        "trying-to-create-scores-txt":
          "This mission already provides the input file; open it for reading.",
        "printing-each-number": "Accumulate and print one final total.",
      },
      success: "The saved numbers returned as one useful total.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 35,
    slug: "safe-score-log",
    unitId: 7,
    kind: "checkpoint",
    title: "Checkpoint: Safe Score Log",
    objective:
      "Validate text, write valid data, read it back, and return a result from one function.",
    permittedThroughLevel: 34,
    introducedConcepts: [],
    lesson: {
      what: "Reliable file workflows validate before writing and verify by reading the saved value.",
      why: "Bad data should not create misleading files.",
      example: {
        code: 'def save_note(text):\n    with open("note.txt", "w") as file:\n        file.write(text)\n    with open("note.txt") as file:\n        return file.read()\nprint(save_note("ready"))',
        stdout: "ready",
        explanation:
          "It demonstrates write-then-read without the checkpoint's validation rule.",
      },
    },
    challenge: {
      brief: "Complete `store_score` exactly as described.",
      constraints: [
        "Require function/default, targeted `ValueError`, negative check, write and read `With` blocks, and return values.",
        "Visible -> `saved: 12` with `score.txt` content `12`.",
        'Hidden: `"7"` saves `7`; `"oops"` returns `invalid` and creates no file; `"-1"` returns `invalid` and creates no file; custom safe filename works.',
      ],
      starter: {
        kind: "inline",
        code: 'def store_score(text, filename="score.txt"):\n    # Convert text safely.\n    # Return "invalid" for conversion failure or a negative score.\n    # Write a valid score, read it back, and return "saved: VALUE".\n    pass\n\nprint(store_score("12"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-35",
      hints: [
        "Convert first inside try/except.",
        "Return early before opening a file when the value is invalid.",
        'Write with `file.write(f"{score}")`, then open the same filename and build `f"saved: {file.read()}"`.',
      ],
      feedback: {
        "invalid-input-creates-a-file":
          "Validate and return before opening write mode.",
        "catching-all-errors": "Only conversion failure is expected here.",
      },
      success: "The score log accepts good data and refuses bad data.",
    },
    reward: { xp: 30, badgeId: "Safe Scripter" },
    estimatedMinutes: 15,
  },
];

export default levels;
