const levels = [
  {
    id: 16,
    slug: "make-a-list",
    unitId: 4,
    kind: "lesson",
    title: "Make a List",
    objective: "Create a list and inspect its length.",
    permittedThroughLevel: 16,
    introducedConcepts: ["C_LIST_LITERAL", "C_LEN"],
    lesson: {
      what: "A list stores an ordered group of values between square brackets. `len(list_name)` reports how many values it contains.",
      why: "Lists let one name represent a changing collection.",
      example: {
        code: 'tools = ["map", "lamp"]\nprint(len(tools))',
        stdout: "2",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Make the three-item list, then print its length and the list.",
      constraints: [
        "Require a list literal assigned to `supplies` with exact string values and order, plus a `len` call.",
        "Visible stdout is exactly `3\n['rope', 'water', 'map']`.",
      ],
      starter: {
        kind: "inline",
        code: "# Create supplies with rope, water, and map in that order.\nsupplies = []\nprint(len(supplies))\nprint(supplies)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-16",
      hints: [
        "List items are separated by commas inside square brackets.",
        "Each supply is text, so each needs quotes.",
        'The assignment begins `supplies = ["rope",`.',
      ],
      feedback: {
        "parentheses-instead-of-brackets": "Lists use square brackets.",
        "one-combined-string": "Each supply must be a separate list item.",
      },
      success: "Your first supply list is packed.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 17,
    slug: "pick-by-position",
    unitId: 4,
    kind: "lesson",
    title: "Pick by Position",
    objective: "Read the first and last list items with indexes.",
    permittedThroughLevel: 17,
    introducedConcepts: ["C_LIST_INDEX"],
    lesson: {
      what: "A list index selects one position. The first index is 0, and -1 selects the last item.",
      why: "Indexing retrieves a specific value without visiting the whole list.",
      example: {
        code: 'colors = ["red", "blue"]\nprint(colors[0])\nprint(colors[-1])',
        stdout: "red\nblue",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Use indexes `0` and `-1`; do not repeat the string literals in print calls.",
      constraints: [
        "Require print calls that use subscripts on `stops` with indexes `0` and `-1` in that order.",
        "Visible stdout is exactly `gate\nsummit`.",
      ],
      starter: {
        kind: "inline",
        code: 'stops = ["gate", "river", "summit"]\n\n# Print the first stop, then the last stop.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-17",
      hints: [
        "The first list position is 0.",
        "Negative one means the final item.",
        "Use `print(stops[...])` twice.",
      ],
      feedback: {
        "index-1-for-first": "Python starts counting list positions at 0.",
        "index-3": "A three-item list has indexes 0, 1, and 2.",
      },
      success: "You found both ends of the trail.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 18,
    slug: "grow-a-list",
    unitId: 4,
    kind: "lesson",
    title: "Grow a List",
    objective: "Add one item with `.append()`.",
    permittedThroughLevel: 18,
    introducedConcepts: ["C_LIST_APPEND"],
    lesson: {
      what: "The `append(value)` method adds one value to the end of a list. The list itself changes.",
      why: "Programs often collect data one item at a time.",
      example: {
        code: 'badges = ["start"]\nbadges.append("loop")\nprint(badges)',
        stdout: "['start', 'loop']",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Append the supplied item and print the new length, then the last item.",
      constraints: [
        "Require exactly one unassigned `supplies.append(new_item)` call, one `len` call, and a printed `supplies[-1]` subscript.",
        "Visible `torch` -> `3\ntorch`; hidden `compass` and `map` must stay dynamic.",
      ],
      starter: {
        kind: "inline",
        code: 'supplies = ["rope", "water"]\nnew_item = input()\n\n# Add new_item, then print the new length and last item.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-18",
      hints: [
        "Call the method on the list: `supplies.append(...)`.",
        "Length changes after append.",
        "The appended item becomes `supplies[-1]`.",
      ],
      feedback: {
        "assigning-append-result":
          "`append()` changes the list and returns no useful list value.",
        "quoted-new-item": "Pass the variable, not the text of its name.",
      },
      success: "The pack grew by one useful item.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 19,
    slug: "visit-every-item",
    unitId: 4,
    kind: "lesson",
    title: "Visit Every Item",
    objective: "Iterate directly over list values.",
    permittedThroughLevel: 18,
    introducedConcepts: [],
    lesson: {
      what: "A `for` loop can visit list values directly. The loop variable becomes each item in order.",
      why: "Most collection work applies the same action to every item.",
      example: {
        code: 'pets = ["fox", "owl"]\nfor pet in pets:\n    print(pet)',
        stdout: "fox\nowl",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print each list item on its own line in list order.",
      constraints: [
        "Require one `For` whose iterable is `stops` and whose loop variable is printed.",
        "Visible stdout is exactly `north\neast\ncamp`; reject three manual print calls.",
      ],
      starter: {
        kind: "inline",
        code: 'stops = ["north", "east", "camp"]\n\n# Print each stop with one for loop.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-19",
      hints: [
        "Loop over the list itself, not a range.",
        "The loop variable represents one stop.",
        "Use the shape `for stop in stops:`.",
      ],
      feedback: {
        "printing-full-list": "Print the loop variable, which is one item.",
        "missing-indentation": "The print belongs inside the loop.",
      },
      success: "Every item received a visit.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 20,
    slug: "supply-manifest",
    unitId: 4,
    kind: "checkpoint",
    title: "Checkpoint: Supply Manifest",
    objective: "Create, grow, index, count, and iterate a list.",
    permittedThroughLevel: 18,
    introducedConcepts: [],
    lesson: {
      what: "A useful list workflow creates a collection, changes it, inspects key positions, and loops over the result.",
      why: "This pattern appears in inventories, queues, and task lists.",
      example: {
        code: 'animals = ["fox"]\nanimals.append("owl")\nprint(f"Count: {len(animals)}")\nfor animal in animals:\n    print(f"* {animal}")',
        stdout: "Count: 2\n* fox\n* owl",
        explanation:
          "It demonstrates the same list workflow with different data and formatting.",
      },
    },
    challenge: {
      brief:
        "Produce `First: VALUE`, `Last: VALUE`, `Count: VALUE`, then one `- ITEM` line per item.",
      constraints: [
        "Require the original list, one dynamic append, indexes `0` and `-1`, `len`, one `For` over `supplies`, and f-strings.",
        "Visible `map` -> `First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map`; hidden `torch` and `compass` must stay dynamic.",
        "Summary lines must precede the loop; reject manual repeated print calls.",
      ],
      starter: {
        kind: "inline",
        code: 'supplies = ["rope", "water"]\nnew_item = input()\n\n# Append new_item.\n# Print First, Last, and Count lines.\n# Then print every item with "- " before it.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-20",
      hints: [
        "Append before calculating first, last, and count.",
        "The three summary lines come before the loop.",
        'Inside the loop, print `f"- {item}"`.',
      ],
      feedback: {
        "loop-before-summary": "Follow the requested output order.",
        "missing-original-items":
          "Append to the existing list instead of replacing it.",
      },
      success: "The full manifest is checked and legible.",
    },
    reward: { xp: 30, badgeId: "List Keeper" },
    estimatedMinutes: 15,
  },
];

export default levels;
