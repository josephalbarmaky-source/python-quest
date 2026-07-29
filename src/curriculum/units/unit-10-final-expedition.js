const levels = [
  {
    id: 46,
    slug: "parse-quantities",
    unitId: 10,
    kind: "project",
    title: "Project: Parse Quantities",
    objective:
      "Build a reusable parser that accepts positive whole-number text and rejects other values.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "A project starts with one small boundary function. Parsing in one place keeps invalid external data away from the rest of the program.",
      why: "Reliable projects separate input cleanup from core behavior.",
      example: {
        code: 'def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return 0\n    if age < 0:\n        return 0\n    return age\nprint(parse_age("9"))',
        stdout: "9",
        explanation:
          "It demonstrates boundary parsing with a different rule and name.",
      },
    },
    challenge: {
      brief: "Complete the project parser.",
      constraints: [
        "Require function, targeted ValueError, int, positive comparison, and returns.",
        'Visible call assertion is parse_quantity("3") == 3 and parse_quantity("bad") == 0.',
        "Top-level stdout must be empty.",
      ],
      starter: {
        kind: "inline",
        code: "def parse_quantity(text):\n    # Return a positive int.\n    # Return 0 for conversion failure, zero, or a negative value.\n    pass",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-46",
      hints: [
        "Convert inside try/except first.",
        "After conversion, reject values below 1.",
        "Return 0 on both invalid paths and the quantity otherwise.",
      ],
      feedback: {
        "negative-quantity": "Only positive quantities enter the pack.",
        "bare-except": "Catch conversion failure with `ValueError`.",
      },
      success: "Project stage one complete: quantities are trustworthy.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 12,
  },
  {
    id: 47,
    slug: "build-quest-pack",
    unitId: 10,
    kind: "project",
    title: "Project: Build QuestPack",
    objective: "Add the QuestPack data model to the cumulative project.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "The model owns the project's inventory and all rules for changing it. Other functions should ask the model to add or total items.",
      why: "One owner for state prevents update rules from being duplicated.",
      example: {
        code: 'class Basket:\n    def __init__(self):\n        self.food = {}\n\n    def add(self, name, amount):\n        self.food[name] = amount\n\nbasket = Basket()\nbasket.add("apple", 2)\nprint(basket.food["apple"])',
        stdout: "2",
        explanation:
          "It shows a smaller model with different data and no duplicate rule.",
      },
    },
    challenge: {
      brief: "Complete the class.",
      constraints: [
        "Carry forward the prior parser and append only class scaffolding.",
        "Create an inventory dictionary in __init__.",
        "Update existing keys in add and sum all quantities in total.",
      ],
      starter: {
        kind: "carry-forward",
        code: "# Carry forward parser and model; add class scaffolding.",
        fromLevelId: 46,
        append:
          "\n\nclass QuestPack:\n    def __init__(self):\n        # Create an empty inventory dictionary.\n        pass\n\n    def add(self, item, quantity):\n        # Add or accumulate quantity.\n        pass\n\n    def total(self):\n        # Sum and return all quantities.\n        pass",
      },
      visibleCaseId: "visible",
      validationId: "level-47",
      hints: [
        "Reuse the class pattern from the checkpoint.",
        "Each instance needs `self.inventory = {}`.",
        "Update existing keys in add; loop over values in total.",
      ],
      feedback: {
        "parser-deleted":
          "Final-project stages accumulate; keep the earlier function.",
        "class-state-replaced":
          "The report needs item names and quantities, so retain the dictionary.",
      },
      success: "Project stage two complete: the pack owns its inventory.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 12,
  },
  {
    id: 48,
    slug: "load-entries",
    unitId: 10,
    kind: "project",
    title: "Project: Load Entries",
    objective:
      "Process a list of `(name, quantity_text)` tuples through the parser and model.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "An orchestration helper connects existing pieces. It loops over entries, parses each quantity, ignores invalid rows, and delegates valid updates to the model.",
      why: "Small connectors keep parsing and storage responsibilities separate.",
      example: {
        code: 'def parse_age(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\ndef load_people(rows):\n    kept = []\n    for name, age_text in rows:\n        age = parse_age(age_text)\n        if age > 0:\n            kept.append((name, age))\n    return kept\nprint(load_people([("Ada", "9"), ("Bo", "bad")]))',
        stdout: "[('Ada', 9)]",
        explanation:
          "It demonstrates a complete connector delegating validation and collection updates with different domain names.",
      },
    },
    challenge: {
      brief: "Complete the loader.",
      constraints: [
        "Carry forward QuestPack and append only loader scaffolding.",
        "Unpack each tuple and parse each quantity.",
        "Add valid rows and keep pack and entries unchanged.",
      ],
      starter: {
        kind: "carry-forward",
        code: "# Carry forward parser and model; add loader helper.",
        fromLevelId: 47,
        append:
          "\n\ndef load_entries(pack, entries):\n    # Unpack each (name, quantity_text) tuple.\n    # Parse the quantity.\n    # Add only positive quantities.\n    # Return pack.\n    pass",
      },
      visibleCaseId: "visible",
      validationId: "level-48",
      hints: [
        "A for loop can unpack `name, quantity_text` directly.",
        "Call `parse_quantity` for every row.",
        "Only call `pack.add` when quantity is greater than zero.",
      ],
      feedback: {
        "invalid-row-inserted":
          "Invalid entries should not become inventory keys.",
        "loader-mutates-input": "Keep input entries untouched while loading.",
      },
      success:
        "Project stage three complete: raw entries become clean inventory.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 12,
  },
  {
    id: 49,
    slug: "save-a-report",
    unitId: 10,
    kind: "project",
    title: "Project: Save a Report",
    objective:
      "Write a deterministic report using the model, dictionary iteration, and `math.ceil`.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "A report function reads model state without changing it, formats each item, calculates a derived value, and writes one predictable file.",
      why: "Separating output keeps the model reusable and makes reports easy to test.",
      example: {
        code: 'import math\nscores = {"Ada": 4, "Sol": 7}\nwith open("scores.txt", "w") as file:\n    file.write("Scores\\n")\n    for name, score in scores.items():\n        file.write(f"{name}: {score}\\n")\n    file.write(f"Groups: {math.ceil(11 / 5)}\\n")',
        stdout: "",
        explanation:
          "It demonstrates reporting with different data and labels.",
      },
    },
    challenge: {
      brief: "Complete the report writer.",
      constraints: [
        "Carry forward the earlier loader and append only report scaffolding.",
        "Write Quest Pack heading and inventory lines to a file.",
        "Calculate and write derived day count with math.ceil.",
      ],
      starter: {
        kind: "carry-forward",
        code: "# Carry forward parser, model, and loader; add reporter helper.",
        fromLevelId: 48,
        append:
          '\n\nimport math\n\ndef save_report(pack, filename="pack_report.txt"):\n    # Write:\n    # Quest Pack\n    # one "name: quantity" line per inventory entry\n    # Total: VALUE\n    # Days: ceil(total / 3)\n    pass',
      },
      visibleCaseId: "visible",
      validationId: "level-49",
      hints: [
        "Open the provided filename in write mode.",
        "Write heading, loop lines, total, then days.",
        "Calculate days with `math.ceil(pack.total() / 3)`.",
      ],
      feedback: {
        "missing-final-newline":
          "Every report line, including Days, ends with `\\n`.",
        "report-sorted":
          "Keep dictionary insertion order; no sorting concept is required.",
      },
      success: "Project stage four complete: the pack can publish a report.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 12,
  },
  {
    id: 50,
    slug: "final-checkpoint-quest-pack-tracker",
    unitId: 10,
    kind: "final",
    title: "Final Checkpoint: Quest Pack Tracker",
    objective:
      "Orchestrate the complete project and demonstrate it with mixed valid, invalid, and duplicate entries.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "A complete small project is a group of focused parts with a clear flow: parse input, update a model, create a report, and return the result.",
      why: "You now have the tools to build and test beginner Python projects independently.",
      example: {
        code: 'def save_lines(lines, filename):\n    with open(filename, "w") as file:\n        for line in lines:\n            file.write(f"{line}\\n")\n\ndef run(lines):\n    save_lines(lines, "people.txt")\n    with open("people.txt") as file:\n        return file.read().strip()\nprint(run(["Ada: 9"]))',
        stdout: "Ada: 9",
        explanation:
          "It shows a complete create-call-read-return orchestration with different data.",
      },
    },
    challenge: {
      brief: "Complete `main` without rewriting the helpers.",
      constraints: [
        "Reuse the cumulative parser, class, loader, and reporter.",
        "Create, load, save, then read and return report text.",
        "Use .strip() before returning.",
      ],
      starter: {
        kind: "carry-forward",
        code: "# Carry forward prior helpers; add final orchestration entry point.",
        fromLevelId: 49,
        append:
          '\n\ndef main(entries, filename="pack_report.txt"):\n    # Create a QuestPack.\n    # Load entries.\n    # Save the report.\n    # Read, strip the final newline, and return the report text.\n    pass\n\ndemo_entries = [\n    ("water", "2"),\n    ("berries", "bad"),\n    ("rope", "1"),\n    ("water", "3"),\n]\nprint(main(demo_entries))',
      },
      visibleCaseId: "visible",
      validationId: "level-50",
      hints: [
        "The helpers already do the difficult work; main only connects them.",
        "Create, load, save, then open the same filename for reading.",
        "Inside the read mode, return `file.read().strip()`.",
      ],
      feedback: {
        "wrong-helper-order":
          "main should reuse helpers in this order: load_entries, save_report.",
        "main-reimplemented":
          "Call the tested helpers instead of duplicating parsing, adding, or reporting.",
        "main-no-return":
          "The function must return report text so callers decide how to display it.",
      },
      success:
        "Expedition complete. You built and tested a real Python project.",
    },
    reward: { xp: 50, badgeId: "Python Trailblazer" },
    estimatedMinutes: 30,
  },
];

export default levels;
