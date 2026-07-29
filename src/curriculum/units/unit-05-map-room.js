const levels = [
  {
    id: 21,
    slug: "label-data-with-dictionaries",
    unitId: 5,
    kind: "lesson",
    title: "Label Data with Dictionaries",
    objective: "Create a dictionary and retrieve values by key.",
    permittedThroughLevel: 21,
    introducedConcepts: ["C_DICT_LITERAL", "C_DICT_LOOKUP"],
    lesson: {
      what: "A dictionary stores key-value pairs. A key is a label used in square brackets to retrieve its value.",
      why: "Dictionaries make related labeled data easy to understand.",
      example: {
        code: 'camp = {"name": "Pine", "beds": 4}\nprint(camp["beds"])',
        stdout: "4",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Fill the dictionary so the two lookups print `Mira` and `4`.",
      constraints: [
        "Require a dictionary literal assigned to `hero` with exact keys/values and two subscript lookups.",
        "Visible stdout is exactly `Mira\n4`.",
      ],
      starter: {
        kind: "inline",
        code: '# Create hero with name Mira and coins 4.\nhero = {}\n\nprint(hero["name"])\nprint(hero["coins"])',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-21",
      hints: [
        "Each dictionary entry has `key: value`.",
        "Both keys are strings.",
        'The literal begins `{"name": "Mira",`.',
      ],
      feedback: {
        "equals-inside-dictionary":
          "Separate each key from its value with a colon.",
        "missing-quotes-around-key": "These keys are text labels.",
      },
      success: "Your data now has useful labels.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 22,
    slug: "update-and-walk-a-dictionary",
    unitId: 5,
    kind: "lesson",
    title: "Update and Walk a Dictionary",
    objective: "Update a dictionary value and iterate over its keys.",
    permittedThroughLevel: 22,
    introducedConcepts: ["C_DICT_UPDATE", "C_DICT_ITERATION"],
    lesson: {
      what: "Assigning through a dictionary key updates that value. Looping over a dictionary directly supplies each key, which can be used for a lookup.",
      why: "Programs often change records and then report every field.",
      example: {
        code: 'stock = {"maps": 2}\nstock["maps"] += 1\nfor key in stock:\n    print(f"{key} {stock[key]}")',
        stdout: "maps 3",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Update coins, then print `name=Mira` and `coins=TOTAL` in dictionary order.",
      constraints: [
        'Require augmented assignment to `hero["coins"]`, a `For` directly over `hero`, lookup `hero[key]`, and an f-string.',
        "Visible bonus `3` -> `name=Mira\ncoins=7`; hidden `0` -> `name=Mira\ncoins=4` and `6` -> `name=Mira\ncoins=10`.",
      ],
      starter: {
        kind: "inline",
        code: 'hero = {"name": "Mira", "coins": 4}\nbonus = int(input())\n\n# Add bonus to coins.\n# Print each entry as key=value by looping over hero.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-22",
      hints: [
        "Update the coins key before the loop.",
        "The loop variable is one key.",
        "Print the value with `hero[key]` inside the f-string.",
      ],
      feedback: {
        "replacing-coins-with-bonus": "Add the bonus to the existing value.",
        "printing-only-keys": "Use each key to look up and print its value.",
      },
      success: "The record was updated and fully reported.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 23,
    slug: "fixed-pairs-with-tuples",
    unitId: 5,
    kind: "lesson",
    title: "Fixed Pairs with Tuples",
    objective: "Create and unpack a two-value tuple.",
    permittedThroughLevel: 23,
    introducedConcepts: ["C_TUPLE", "C_DICT_ITEMS"],
    lesson: {
      what: "A tuple is an ordered collection usually used for a fixed group. Unpacking assigns its positions to multiple names at once; dictionary `.items()` supplies key-value tuples that can be unpacked the same way.",
      why: "Tuples are convenient for coordinates and paired return values.",
      example: {
        code: 'record = {"maps": 2}\nfor key, value in record.items():\n    print(f"{key}: {value}")',
        stdout: "maps: 2",
        explanation:
          "It shows dictionary item pairs being unpacked; the challenge practices the same unpacking with a coordinate tuple.",
      },
    },
    challenge: {
      brief: "Build a tuple from both inputs, unpack it, and print `x + y`.",
      constraints: [
        "Require a two-element `Tuple`, unpack assignment, and sum of unpacked names.",
        "Visible `3`, `8` -> `11`; hidden `0`, `5` -> `5` and `-2`, `7` -> `5`.",
      ],
      starter: {
        kind: "inline",
        code: "first = int(input())\nsecond = int(input())\n\n# Put the values in point, unpack x and y, then print their sum.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-23",
      hints: [
        "A tuple uses parentheses and a comma.",
        "Unpack with `x, y = point`.",
        "Print the sum only after unpacking.",
      ],
      feedback: {
        "list-instead-of-tuple":
          "This mission asks for a fixed tuple with parentheses.",
        "printing-tuple": "Unpack and add its two numeric values.",
      },
      success: "The coordinate pair unpacked cleanly.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 24,
    slug: "unique-values-with-sets",
    unitId: 5,
    kind: "lesson",
    title: "Unique Values with Sets",
    objective: "Use a set to remove duplicates and test membership.",
    permittedThroughLevel: 24,
    introducedConcepts: ["C_SET_LITERAL", "C_MEMBERSHIP"],
    lesson: {
      what: "A set keeps only unique values. The `in` operator asks whether a value belongs to a collection.",
      why: "Sets make duplicate removal and membership questions simple.",
      example: {
        code: 'tags = {"map", "map", "lamp"}\nprint(len(tags))\nprint("map" in tags)',
        stdout: "2\nTrue",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print the number of unique colors and the boolean membership result.",
      constraints: [
        "Require a `Set` containing all three variables, `len`, and an `In` comparison.",
        "Visible `blue`, `red`, `blue` -> `2\nTrue`; hidden `red`, `green`, `red` -> `2\nFalse` and `blue`, `blue`, `blue` -> `1\nTrue`.",
      ],
      starter: {
        kind: "inline",
        code: 'first = input()\nsecond = input()\nthird = input()\n\n# Create colors as a set from all three answers.\n# Print its size, then whether "blue" is present.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-24",
      hints: [
        "Put the three variables between curly braces.",
        "A set discards repeated values automatically.",
        'Membership is written `"blue" in colors`.',
      ],
      feedback: {
        "dictionary-syntax": "A set has values but no colons.",
        "text-true-false": "Print the membership comparison itself.",
      },
      success: "Duplicates cleared; membership confirmed.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 25,
    slug: "explorer-profile",
    unitId: 5,
    kind: "checkpoint",
    title: "Checkpoint: Explorer Profile",
    objective:
      "Combine dictionary update/iteration, tuple unpacking, and set uniqueness.",
    permittedThroughLevel: 24,
    introducedConcepts: [],
    lesson: {
      what: "Different collections express different shapes: dictionaries label fields, tuples hold fixed positions, and sets keep unique values.",
      why: "Choosing the right collection makes a program clearer.",
      example: {
        code: 'camp = {"name": "Pine"}\npoint = (2, 3)\nx, y = point\ntools = {"map", "map", "lamp"}\nfor key, value in camp.items():\n    print(f"{key}: {value}")\nprint(x + y)\nprint(len(tools))',
        stdout: "name: Pine\n5\n2",
        explanation:
          "It combines the three collection shapes with different data.",
      },
    },
    challenge: {
      brief: "Produce the four requested lines in that order.",
      constraints: [
        "Require dictionary key update, `.items()` loop, tuple unpack, set, and length.",
        "Visible `Mira`, `guide`, `scout` -> `name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2`; hidden `Ari`, `cook`, `cook` -> `name: Ari\nvisits: 2\nCoordinate total: 7\nUnique roles: 2` and `Bo`, `guide`, `guide` -> `name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1`.",
      ],
      starter: {
        kind: "inline",
        code: 'name = input()\nfirst_role = input()\nsecond_role = input()\n\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\n\n# Increase visits once.\n# Print profile entries as key: value.\n# Unpack position and print Coordinate total: VALUE.\n# Print Unique roles: VALUE.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-25",
      hints: [
        'Update `profile["visits"]` before iterating.',
        "The profile loop prints the first two lines in insertion order.",
        "Unpack `position`, then use `len(roles)` for the final line.",
      ],
      feedback: {
        "three-unique-roles-in-visible-case":
          "Sets merge duplicate `guide` values.",
        "dictionary-printed-as-one-value":
          "Use `.items()` and one formatted line per entry.",
      },
      success: "Every collection is doing the job it fits best.",
    },
    reward: { xp: 30, badgeId: "Collection Cartographer" },
    estimatedMinutes: 15,
  },
];

export default levels;
