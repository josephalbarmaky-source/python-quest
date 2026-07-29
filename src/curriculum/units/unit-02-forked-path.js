const levels = [
  {
    id: 6,
    slug: "ask-the-player",
    unitId: 2,
    kind: "lesson",
    title: "Ask the Player",
    objective: "Read one text value with `input()` and use it in output.",
    permittedThroughLevel: 6,
    introducedConcepts: ["C_INPUT"],
    lesson: {
      what: "`input()` pauses for one answer and returns that answer as text. In Python Quest, the mission supplies test answers automatically.",
      why: "Input lets the same program respond to different people.",
      example: {
        code: 'city = input()\nprint(f"Next stop: {city}")',
        stdout: "Next stop: Lyon",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Read one name and print `Welcome, NAME!`.",
      constraints: [
        "Require one assigned `input()` call and an f-string using that variable.",
        "Visible input `Mira` -> `Welcome, Mira!`; hidden `Ada` and `Bo` must produce matching greetings.",
        "Exactly one input must be consumed.",
      ],
      starter: {
        kind: "inline",
        code: "name = input()\n# Greet the supplied name with an f-string.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-06",
      hints: [
        "`input()` already gives you text.",
        "Store the answer, then place that variable in an f-string.",
        'Use the shape `print(f"Welcome, {name}!")`.',
      ],
      feedback: {
        "printing-the-word-name":
          "Put the variable in braces inside an f-string.",
        "calling-input-twice": "This mission provides exactly one answer.",
      },
      success: "Your program answered a real traveler.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 7,
    slug: "text-into-numbers",
    unitId: 2,
    kind: "lesson",
    title: "Text into Numbers",
    objective: "Convert input text with `int()` and multiply two numbers.",
    permittedThroughLevel: 7,
    introducedConcepts: ["C_INT_CONVERSION"],
    lesson: {
      what: "`input()` returns text, even when the answer looks numeric. `int(text)` converts whole-number text into a number.",
      why: "Conversion lets user answers participate in calculations.",
      example: {
        code: "age = int(input())\nprint(age + 1)",
        stdout: "10",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Read width and height, convert both with `int()`, and print the rectangular area.",
      constraints: [
        "Require two input calls, two conversions using `int`, and multiplication.",
        "Visible `4`, `3` -> `12`; hidden `7`, `5` -> `35` and `1`, `9` -> `9`.",
      ],
      starter: {
        kind: "inline",
        code: "width_text = input()\nheight_text = input()\n\n# Convert both answers, then print their product.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-07",
      hints: [
        "Convert each stored text answer before multiplying.",
        "Area is width times height.",
        "A conversion line can look like `width = int(width_text)`.",
      ],
      feedback: {
        "concatenated-text-such-as-43":
          "Convert both answers before using `*`.",
        "one-input-call": "The mission supplies width first and height second.",
      },
      success: "Text became numbers, and the area checks out.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 8,
    slug: "true-or-false",
    unitId: 2,
    kind: "lesson",
    title: "True or False",
    objective: "Produce booleans with greater-than and equality comparisons.",
    permittedThroughLevel: 8,
    introducedConcepts: ["C_COMPARISON"],
    lesson: {
      what: "A comparison asks a yes-or-no question. Python answers with the boolean values `True` or `False`.",
      why: "Decisions start with questions the program can evaluate.",
      example: {
        code: "coins = 8\nprint(coins >= 5)",
        stdout: "True",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print two booleans: `number > 10`, then `number == 10`.",
      constraints: [
        "Require `Gt` and `Eq` comparisons.",
        "Visible `12` -> `True\nFalse`; hidden `10` -> `False\nTrue` and `4` -> `False\nFalse`.",
      ],
      starter: {
        kind: "inline",
        code: "number = int(input())\n\n# Print whether number is greater than 10.\n# Then print whether number is exactly 10.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-08",
      hints: [
        "Each comparison can go directly inside `print()`.",
        "Greater-than uses `>`.",
        "Equality asks with `==`, not `=`.",
      ],
      feedback: {
        "assignment-in-comparison": "Use `==` to ask whether values are equal.",
        "quoted-booleans":
          "Print the comparisons themselves, not text that says True or False.",
      },
      success: "Your program can now answer yes-or-no questions.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 9,
    slug: "choose-a-path",
    unitId: 2,
    kind: "lesson",
    title: "Choose a Path",
    objective: "Use `if`, `elif`, and `else` to choose one of three outputs.",
    permittedThroughLevel: 9,
    introducedConcepts: ["C_CONDITIONAL"],
    lesson: {
      what: "`if` tests the first condition, `elif` tests another only when needed, and `else` handles everything left. Only the first matching branch runs.",
      why: "Branches let one program handle different situations.",
      example: {
        code: 'light = 2\nif light == 0:\n    print("dark")\nelse:\n    print("lit")',
        stdout: "lit",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print `hot`, `mild`, or `cold` using one `if`/`elif`/`else` chain.",
      constraints: [
        "Require the canonical `ifElifElseChain` relationship (nested `If` in `orelse` plus a final else block).",
        "Visible `30` -> `hot`; hidden `20` -> `mild`, `15` -> `mild`, and `5` -> `cold`.",
      ],
      starter: {
        kind: "inline",
        code: "temperature = int(input())\n\n# Above 25: hot\n# From 15 through 25: mild\n# Below 15: cold",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-09",
      hints: [
        "Test the hottest range first.",
        "After `temperature > 25` fails, test `temperature >= 15`.",
        "The final `else` needs no condition.",
      ],
      feedback: {
        "missing-colons": "Each branch heading ends with a colon.",
        "separate-if-blocks": "Use one chain so only one label prints.",
      },
      success: "The trail now changes when the conditions change.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 10,
    slug: "gatekeeper",
    unitId: 2,
    kind: "checkpoint",
    title: "Checkpoint: Gatekeeper",
    objective:
      "Combine input, integer conversion, comparisons, branching, variables, and f-string output.",
    permittedThroughLevel: 9,
    introducedConcepts: [],
    lesson: {
      what: "Interactive programs read values, convert them when needed, choose a branch, and format the result.",
      why: "This pattern powers forms, menus, and simple games.",
      example: {
        code: 'name = "Ada"\nage = 16\nif age < 16:\n    label = "junior"\nelse:\n    label = "senior"\nprint(f"{name}: {label}")',
        stdout: "Ada: senior",
        explanation:
          "This example shows the same read-decide-format flow with different labels and fixed data.",
      },
    },
    challenge: {
      brief:
        "Assign the correct rank with `if`/`elif`/`else`, then print `NAME: RANK`.",
      constraints: [
        "Require two inputs, `int`, an assigned `rank`, a three-way conditional, and an f-string.",
        "Visible `Mia`, `9` -> `Mia: apprentice`; hidden `Arun`, `15` -> `Arun: scout`, `Sol`, `18` -> `Sol: explorer`, and boundary age `13` -> `scout`.",
      ],
      starter: {
        kind: "inline",
        code: 'name = input()\nage = int(input())\nrank = ""\n\n# Under 13: apprentice\n# From 13 through 17: scout\n# 18 or older: explorer\n\nprint(f"{name}: {rank}")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-10",
      hints: [
        "Handle the youngest range first.",
        "The middle branch begins only after under-13 has failed.",
        "Assign one of the three words to `rank`; keep the final print.",
      ],
      feedback: {
        "age-13-labeled-apprentice":
          "Check the exact boundary: apprentice means under 13.",
        "printing-in-every-branch-plus-final-print":
          "Assign `rank` in the branches and print once.",
      },
      success: "The gatekeeper recognizes every traveler.",
    },
    reward: { xp: 30, badgeId: "Path Chooser" },
    estimatedMinutes: 15,
  },
];

export default levels;
