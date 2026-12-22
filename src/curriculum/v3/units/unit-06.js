export default [
  {
    id: 32,
    key: "decisions/single-if",
    slug: "single-if",
    title: "An optional message",
    objective: "Run a statement only when a condition is true.",
    intro: ["C_IF_ELSE"],
    what: "An if statement ends with a colon. The following indented statements belong to it and run only when its condition is true. Code after the block runs either way. Four spaces make the block easy to see.",
    goal: "Give a badge for a high score.",
    steps: [
      "Read the score (a whole number).",
      "If it is 80 or more, print `Badge earned`.",
      "Always print `Checked` at the end.",
    ],
    starter:
      "# Run a statement only when a condition is true.\n# Write your solution below.\n",
    hints: [
      "Only the award message is conditional. The completion message belongs after the conditional block.",
      "A common mistake: The boundary score of eighty also earns the badge.",
      "The key line looks like this: `if score >= 80:`",
    ],
    example: {
      code: 'score = int(input())\nif score >= 80:\n    print("Badge earned")\nprint("Checked")',
      stdout: "Checked",
      inputs: ["79"],
    },
    practice: {
      starter: "# Practice: An optional message\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["85"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Badge earned\nChecked",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["79"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Checked",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["80"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Badge earned\nChecked",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["80"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Badge earned\nChecked",
        },
        {
          type: "inputsConsumed",
          count: 1,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["79"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Checked",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "int",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "node",
        node: "Compare",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
    ],
  },
  {
    id: 33,
    key: "decisions/two-paths",
    slug: "two-paths",
    title: "Choose one of two paths",
    objective: "Use if and else for complementary outcomes.",
    intro: [],
    what: "else has no condition: it handles every case where the if condition was false. Align else with if. Exactly one branch runs, so the program produces one classification even at a boundary.",
    goal: "Say whether someone is an adult or a junior.",
    steps: [
      "Read the age (a whole number).",
      "Print `adult` if it is 18 or more. Otherwise print `junior`.",
    ],
    starter:
      "# Use if and else for complementary outcomes.\n# Write your solution below.\n",
    hints: [
      "Choose one branch for the adult threshold and a second branch for every remaining age.",
      "A common mistake: The adult branch begins at eighteen.",
      "The key line looks like this: `if age >= 18:`",
    ],
    example: {
      code: 'age = int(input())\nif age >= 18:\n    print("adult")\nelse:\n    print("junior")',
      stdout: "junior",
      inputs: ["17"],
    },
    practice: {
      starter:
        "# Practice: Choose one of two paths\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["18"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "adult",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["17"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "junior",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["25"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "adult",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["18"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "adult",
        },
        {
          type: "inputsConsumed",
          count: 1,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["17"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "junior",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "int",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "node",
        node: "Compare",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
    ],
  },
  {
    id: 34,
    key: "decisions/three-categories",
    slug: "three-categories",
    title: "Ordered score categories",
    objective: "Use elif to test a second condition only when needed.",
    intro: ["C_ELIF"],
    what: "An if/elif/else chain is checked from top to bottom. Once a condition succeeds, later branches are skipped. Put the highest threshold first when categories overlap, or high values may be captured by a lower category.",
    goal: "Turn a score into a word.",
    steps: [
      "Read the score (a whole number).",
      "Print `excellent` for 90 or more, `pass` for 60 or more, or `retry` for anything lower.",
    ],
    starter:
      "# Use elif to test a second condition only when needed.\n# Write your solution below.\n",
    hints: [
      "Order the thresholds from highest to lowest so a high score cannot be captured by a lower band first.",
      "A common mistake: The top branch must not swallow the middle category.",
      "The key line looks like this: `elif score >= 60:`",
    ],
    example: {
      code: 'score = int(input())\nif score >= 90:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
      stdout: "pass",
      inputs: ["60"],
    },
    practice: {
      starter:
        "# Practice: Ordered score categories\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["90"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "excellent",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["60"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "pass",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["59"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "retry",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["60"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "pass",
        },
        {
          type: "inputsConsumed",
          count: 1,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["60"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "pass",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "int",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 2,
      },
      {
        kind: "node",
        node: "Compare",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 35,
    key: "decisions/discount",
    slug: "discount",
    title: "A conditional discount",
    objective: "Calculate a price using a branch-specific rate.",
    intro: [],
    what: "A decision can assign a value that later code uses. Set discount in both branches, then calculate the payable amount once after the decision. This avoids repeating shared output and makes it clear that every path provides a value.",
    goal: "Give 10% off big orders.",
    steps: [
      "Read the order total (a decimal).",
      "Take 10% off if it is 100 or more.",
      "Print `Pay:` and the amount with two decimals.",
    ],
    starter:
      "# Calculate a price using a branch-specific rate.\n# Write your solution below.\n",
    hints: [
      "Decide the discount from the subtotal, then calculate one final payment outside the branch.",
      "A common mistake: A discount reduces the amount due.",
      "The key line looks like this: `pay = subtotal * 0.9`",
    ],
    example: {
      code: 'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal - discount\nprint(f"Pay: {pay:.2f}")',
      stdout: "Pay: 80.00",
      inputs: ["80"],
    },
    practice: {
      starter:
        "# Practice: A conditional discount\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["100"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Pay: 90.00",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["80"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Pay: 80.00",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["125"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Pay: 112.50",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["125"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Pay: 112.50",
        },
        {
          type: "inputsConsumed",
          count: 1,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["80"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Pay: 80.00",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "float",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "node",
        node: "BinOp",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 36,
    key: "decisions/nested",
    slug: "nested",
    title: "Check the outer rule first",
    objective: "Nest one decision inside another.",
    intro: [],
    what: "Indentation can place a decision inside another branch. The inner condition is checked only after the outer condition succeeds. Use nesting when a second question matters only for a particular first answer.",
    goal: "Decide what to show a club member.",
    steps: [
      "Read the membership answer, then the points (a whole number).",
      "If membership is not `yes`, print `join`.",
      "Otherwise print `reward` for 50 points or more, or `collect` for fewer.",
    ],
    starter:
      "# Nest one decision inside another.\n# Write your solution below.\n",
    hints: [
      "Check membership before examining points; points only matter for members.",
      "A common mistake: The inner reward boundary includes fifty points.",
      'The key line looks like this: `if membership != "yes":`',
    ],
    example: {
      code: 'member = input()\npoints = int(input())\nif member == "yes":\n    if points >= 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
      stdout: "collect",
      inputs: ["yes", "20"],
    },
    practice: {
      starter:
        "# Practice: Check the outer rule first\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["yes", "50"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "reward",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["yes", "20"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "collect",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["no", "100"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "join",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["yes", "50"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "reward",
        },
        {
          type: "inputsConsumed",
          count: 2,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["yes", "20"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "collect",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "int",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 2,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 37,
    key: "decisions/parity",
    slug: "parity",
    title: "Even or odd",
    objective: "Use a remainder inside a decision.",
    intro: [],
    what: "For an integer, number % 2 is zero exactly when it is even. Combine the remainder expression with == 0. This also handles zero and negative integers because evenness depends on divisibility, not magnitude.",
    goal: "Say whether a number is even or odd.",
    steps: [
      "Read a whole number.",
      "Print `even` if dividing by 2 leaves nothing over. Otherwise print `odd`.",
    ],
    starter:
      "# Use a remainder inside a decision.\n# Write your solution below.\n",
    hints: [
      "A whole number’s remainder after division by two distinguishes the two categories.",
      "A common mistake: That condition swaps the classifications.",
      "The key line looks like this: `if number % 2 == 0:`",
    ],
    example: {
      code: 'number = int(input())\nif number % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
      stdout: "odd",
      inputs: ["7"],
    },
    practice: {
      starter: "# Practice: Even or odd\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["8"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "even",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["7"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "odd",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "even",
          },
          {
            type: "inputsConsumed",
            count: 1,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "even",
        },
        {
          type: "inputsConsumed",
          count: 1,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["7"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "odd",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "int",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Mod",
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 38,
    key: "decisions/maximum",
    slug: "maximum",
    title: "Choose the larger measurement",
    objective: "Compare two values and preserve ties.",
    intro: [],
    what: "A two-way choice can store one of two values. Use the same output step after the branch. When the values tie, either input has the same numeric result, so no extra tie branch is required here.",
    goal: "Find the larger of two numbers.",
    steps: [
      "Read two decimals.",
      "Pick the larger one. If they are equal, either is fine.",
      "Print `Larger:` and the number with one decimal.",
    ],
    starter:
      "# Compare two values and preserve ties.\n# Write your solution below.\n",
    hints: [
      "Choose and store one of the two entered values before formatting the result.",
      "A common mistake: Reversing the comparison selects the smaller value.",
      "The key line looks like this: `if a >= b:`",
    ],
    example: {
      code: 'a = float(input())\nb = float(input())\nif a >= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
      stdout: "Larger: 9.0",
      inputs: ["9", "4"],
    },
    practice: {
      starter:
        "# Practice: Choose the larger measurement\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3.5", "8.0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Larger: 8.0",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["9", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Larger: 9.0",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["5", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Larger: 5.0",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["3.5", "8.0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Larger: 8.0",
        },
        {
          type: "inputsConsumed",
          count: 2,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["9", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Larger: 9.0",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "float",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "node",
        node: "Compare",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 39,
    key: "decisions/safe-division",
    slug: "safe-division",
    title: "Guard a calculation",
    objective: "Avoid division by zero with an explicit branch.",
    intro: [],
    what: "Check a denominator before dividing. If it is zero, display a clear message and skip the division. Otherwise calculate normally. Put the risky operation inside the safe branch so it cannot execute on the zero path.",
    goal: "Divide two numbers safely.",
    steps: [
      "Read two decimals: the top, then the bottom.",
      "If the bottom is 0, print `Cannot divide`.",
      "Otherwise print the answer with two decimals.",
    ],
    starter:
      "# Avoid division by zero with an explicit branch.\n# Write your solution below.\n",
    hints: [
      "Check the denominator before performing a division that could fail.",
      "A common mistake: The denominator determines whether division is defined.",
      "The key line looks like this: `if bottom == 0:`",
    ],
    example: {
      code: 'numerator = float(input())\ndenominator = float(input())\nif denominator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
      stdout: "4.50",
      inputs: ["9", "2"],
    },
    practice: {
      starter: "# Practice: Guard a calculation\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["9", "0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Cannot divide",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["9", "2"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "4.50",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["0", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "0.00",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["0", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "0.00",
        },
        {
          type: "inputsConsumed",
          count: 2,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["9", "2"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "4.50",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "float",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Div",
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
  {
    id: 40,
    key: "decisions/shipping",
    slug: "shipping",
    title: "Checkpoint: a delivery quote",
    objective:
      "Combine categories, a free-delivery threshold and formatted totals.",
    intro: [],
    what: "Start by classifying the destination, then apply an override for a sufficiently large order. The order matters: compute the normal fee first, then replace it with zero when the free-delivery rule applies. Finally add the selected fee to the subtotal.",
    goal: "Work out the delivery cost of an order.",
    steps: [
      "Read the destination (`local` or `remote`), then the order total (a decimal).",
      "Delivery is `5` for local and `12` for remote. It is free when the order is 100 or more.",
      "Print `Delivery:` and `Total:` (order plus delivery) with two decimals.",
    ],
    starter:
      "# Combine categories, a free-delivery threshold and formatted totals.\n# Write your solution below.\n",
    hints: [
      "Choose a destination charge, then consider whether the order qualifies for free delivery.",
      "A common mistake: Exactly one hundred qualifies for free delivery.",
      "The key line looks like this: `if subtotal >= 100:`",
    ],
    example: {
      code: 'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal >= 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
      stdout: "Delivery: 5.00\nTotal: 45.00",
      inputs: ["local", "40"],
    },
    practice: {
      starter:
        "# Practice: Checkpoint: a delivery quote\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["remote", "60"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Delivery: 12.00\nTotal: 72.00",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["local", "40"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Delivery: 5.00\nTotal: 45.00",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["remote", "100"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Delivery: 0.00\nTotal: 100.00",
          },
          {
            type: "inputsConsumed",
            count: 2,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["remote", "100"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Delivery: 0.00\nTotal: 100.00",
        },
        {
          type: "inputsConsumed",
          count: 2,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["local", "40"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Delivery: 5.00\nTotal: 45.00",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
      {
        kind: "call",
        name: "float",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
        min: 1,
      },
      {
        kind: "node",
        node: "BinOp",
        min: 1,
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: null,
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
      "C_MULT_DIV_GROUP",
      "C_FLOOR_DIVISION",
      "C_MODULO",
      "C_POWER",
      "C_F_STRING",
      "C_NUMBER_FORMAT",
      "C_STR",
      "C_NEWLINE_ESCAPE",
      "C_TYPE",
      "C_EQUALITY",
      "C_BOOLEAN_LITERAL",
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
      "C_BOOLEAN_NOT",
      "C_IF_ELSE",
      "C_ELIF",
    ],
  },
];
