export default [
  {
    id: 32,
    key: "decisions/single-if",
    slug: "single-if",
    title: "An optional message",
    objective: "Run a statement only when a condition is true.",
    intro: ["C_IF_ELSE"],
    what: "An if statement ends with a colon. The following indented statements belong to it and run only when its condition is true. Code after the block runs either way. Four spaces make the block easy to see.",
    task: 'Read integer score. Print "Badge earned" only when score>=80. Always print "Checked" afterwards.',
    starter:
      "# Run a statement only when a condition is true.\n# Write your solution below.\n",
    criteria: [
      'Read integer score. Print "Badge earned" only when score>=80. Always print "Checked" afterwards.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "An if statement ends with a colon. The following indented statements belong to it and run only when its condition is true. Code after the block runs either way. Four spaces make the block easy to see.",
      "Check this likely mistake: The boundary score of eighty also earns the badge.",
    ],
    example: {
      code: 'score = int(input())\nif score >= 80:\n    print("Badge earned")\nprint("Checked")',
      stdout: "Checked",
      inputs: ["79"],
      explanation:
        "Follow the example in order. It reads 79. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Run a statement only when a condition is true.",
      brief:
        'Read integer score. Print "Badge earned" only when score>=80. Always print "Checked" afterwards. Write the program yourself, then run it with the practice sample below.',
      starter: "# Practice: An optional message\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Only the award message is conditional. The completion message belongs after the conditional block.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: An optional message\n# Write your program below.\n",
        stdout: "Badge earned\nChecked",
        inputs: ["80"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read integer age. Print "adult" for age>=18, otherwise "junior".',
    starter:
      "# Use if and else for complementary outcomes.\n# Write your solution below.\n",
    criteria: [
      'Read integer age. Print "adult" for age>=18, otherwise "junior".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "else has no condition: it handles every case where the if condition was false. Align else with if. Exactly one branch runs, so the program produces one classification even at a boundary.",
      "Check this likely mistake: The adult branch begins at eighteen.",
    ],
    example: {
      code: 'age = int(input())\nif age >= 18:\n    print("adult")\nelse:\n    print("junior")',
      stdout: "junior",
      inputs: ["17"],
      explanation:
        "Follow the example in order. It reads 17. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use if and else for complementary outcomes.",
      brief:
        'Read integer age. Print "adult" for age>=18, otherwise "junior". Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Choose one of two paths\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Choose one branch for the adult threshold and a second branch for every remaining age.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Choose one of two paths\n# Write your program below.\n",
        stdout: "adult",
        inputs: ["18"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read integer score. Print "excellent" for >=90, "pass" for >=60, otherwise "retry".',
    starter:
      "# Use elif to test a second condition only when needed.\n# Write your solution below.\n",
    criteria: [
      'Read integer score. Print "excellent" for >=90, "pass" for >=60, otherwise "retry".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "An if/elif/else chain is checked from top to bottom. Once a condition succeeds, later branches are skipped. Put the highest threshold first when categories overlap, or high values may be captured by a lower category.",
      "Check this likely mistake: The top branch must not swallow the middle category.",
    ],
    example: {
      code: 'score = int(input())\nif score >= 90:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
      stdout: "pass",
      inputs: ["60"],
      explanation:
        "Follow the example in order. It reads 60. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Use elif to test a second condition only when needed.",
      brief:
        'Read integer score. Print "excellent" for >=90, "pass" for >=60, otherwise "retry". Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Ordered score categories\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Order the thresholds from highest to lowest so a high score cannot be captured by a lower band first.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Ordered score categories\n# Write your program below.\n",
        stdout: "pass",
        inputs: ["60"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read float subtotal. Apply a 10% discount when subtotal>=100, otherwise zero discount. Print Pay: with two decimals.",
    starter:
      "# Calculate a price using a branch-specific rate.\n# Write your solution below.\n",
    criteria: [
      "Read float subtotal. Apply a 10% discount when subtotal>=100, otherwise zero discount. Print Pay: with two decimals.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A decision can assign a value that later code uses. Set discount in both branches, then calculate the payable amount once after the decision. This avoids repeating shared output and makes it clear that every path provides a value.",
      "Check this likely mistake: A discount reduces the amount due.",
    ],
    example: {
      code: 'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal - discount\nprint(f"Pay: {pay:.2f}")',
      stdout: "Pay: 80.00",
      inputs: ["80"],
      explanation:
        "Follow the example in order. It reads 80. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Calculate a price using a branch-specific rate.",
      brief:
        "Read float subtotal. Apply a 10% discount when subtotal>=100, otherwise zero discount. Print Pay: with two decimals. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: A conditional discount\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Decide the discount from the subtotal, then calculate one final payment outside the branch.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: A conditional discount\n# Write your program below.\n",
        stdout: "Pay: 112.50",
        inputs: ["125"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read membership text and integer points. If membership is not "yes", print "join". Otherwise print "reward" for points>=50 or "collect" below 50.',
    starter:
      "# Nest one decision inside another.\n# Write your solution below.\n",
    criteria: [
      'Read membership text and integer points. If membership is not "yes", print "join". Otherwise print "reward" for points>=50 or "collect" below 50.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Indentation can place a decision inside another branch. The inner condition is checked only after the outer condition succeeds. Use nesting when a second question matters only for a particular first answer.",
      "Check this likely mistake: The inner reward boundary includes fifty points.",
    ],
    example: {
      code: 'member = input()\npoints = int(input())\nif member == "yes":\n    if points >= 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
      stdout: "collect",
      inputs: ["yes", "20"],
      explanation:
        "Follow the example in order. It reads yes, 20. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Nest one decision inside another.",
      brief:
        'Read membership text and integer points. If membership is not "yes", print "join". Otherwise print "reward" for points>=50 or "collect" below 50. Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Check the outer rule first\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Check membership before examining points; points only matter for members.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Check the outer rule first\n# Write your program below.\n",
        stdout: "reward",
        inputs: ["yes", "50"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read an integer. Print "even" when its remainder after division by 2 is zero; otherwise print "odd".',
    starter:
      "# Use a remainder inside a decision.\n# Write your solution below.\n",
    criteria: [
      'Read an integer. Print "even" when its remainder after division by 2 is zero; otherwise print "odd".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "For an integer, number % 2 is zero exactly when it is even. Combine the remainder expression with == 0. This also handles zero and negative integers because evenness depends on divisibility, not magnitude.",
      "Check this likely mistake: That condition swaps the classifications.",
    ],
    example: {
      code: 'number = int(input())\nif number % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
      stdout: "odd",
      inputs: ["7"],
      explanation:
        "Follow the example in order. It reads 7. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use a remainder inside a decision.",
      brief:
        'Read an integer. Print "even" when its remainder after division by 2 is zero; otherwise print "odd". Write the program yourself, then run it with the practice sample below.',
      starter: "# Practice: Even or odd\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "A whole number’s remainder after division by two distinguishes the two categories.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Even or odd\n# Write your program below.\n",
        stdout: "even",
        inputs: ["0"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read two floats. Select the larger one using if/else and print Larger: with one decimal place.",
    starter:
      "# Compare two values and preserve ties.\n# Write your solution below.\n",
    criteria: [
      "Read two floats. Select the larger one using if/else and print Larger: with one decimal place.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A two-way choice can store one of two values. Use the same output step after the branch. When the values tie, either input has the same numeric result, so no extra tie branch is required here.",
      "Check this likely mistake: Reversing the comparison selects the smaller value.",
    ],
    example: {
      code: 'a = float(input())\nb = float(input())\nif a >= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
      stdout: "Larger: 9.0",
      inputs: ["9", "4"],
      explanation:
        "Follow the example in order. It reads 9, 4. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Compare two values and preserve ties.",
      brief:
        "Read two floats. Select the larger one using if/else and print Larger: with one decimal place. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Choose the larger measurement\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Choose and store one of the two entered values before formatting the result.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Choose the larger measurement\n# Write your program below.\n",
        stdout: "Larger: 8.0",
        inputs: ["3.5", "8.0"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read float numerator and denominator. If denominator is zero print "Cannot divide"; otherwise print the quotient with two decimals and no label.',
    starter:
      "# Avoid division by zero with an explicit branch.\n# Write your solution below.\n",
    criteria: [
      'Read float numerator and denominator. If denominator is zero print "Cannot divide"; otherwise print the quotient with two decimals and no label.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Check a denominator before dividing. If it is zero, display a clear message and skip the division. Otherwise calculate normally. Put the risky operation inside the safe branch so it cannot execute on the zero path.",
      "Check this likely mistake: The denominator determines whether division is defined.",
    ],
    example: {
      code: 'numerator = float(input())\ndenominator = float(input())\nif denominator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
      stdout: "4.50",
      inputs: ["9", "2"],
      explanation:
        "Follow the example in order. It reads 9, 2. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Avoid division by zero with an explicit branch.",
      brief:
        'Read float numerator and denominator. If denominator is zero print "Cannot divide"; otherwise print the quotient with two decimals and no label. Write the program yourself, then run it with the practice sample below.',
      starter: "# Practice: Guard a calculation\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Check the denominator before performing a division that could fail.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Guard a calculation\n# Write your program below.\n",
        stdout: "0.00",
        inputs: ["0", "4"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: 'Read destination ("local" or "remote") and float subtotal. Base delivery is 5 local, 12 remote. Orders >=100 have free delivery. Print Delivery: and Total: on separate lines with two decimals.',
    starter:
      "# Combine categories, a free-delivery threshold and formatted totals.\n# Write your solution below.\n",
    criteria: [
      'Read destination ("local" or "remote") and float subtotal. Base delivery is 5 local, 12 remote. Orders >=100 have free delivery. Print Delivery: and Total: on separate lines with two decimals.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Start by classifying the destination, then apply an override for a sufficiently large order. The order matters: compute the normal fee first, then replace it with zero when the free-delivery rule applies. Finally add the selected fee to the subtotal.",
      "Check this likely mistake: Exactly one hundred qualifies for free delivery.",
    ],
    example: {
      code: 'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal >= 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
      stdout: "Delivery: 5.00\nTotal: 45.00",
      inputs: ["local", "40"],
      explanation:
        "Follow the example in order. It reads local, 40. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Combine categories, a free-delivery threshold and formatted totals.",
      brief:
        'Read destination ("local" or "remote") and float subtotal. Base delivery is 5 local, 12 remote. Orders >=100 have free delivery. Print Delivery: and Total: on separate lines with two decimals. Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Checkpoint: a delivery quote\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Choose a destination charge, then consider whether the order qualifies for free delivery.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Checkpoint: a delivery quote\n# Write your program below.\n",
        stdout: "Delivery: 0.00\nTotal: 100.00",
        inputs: ["remote", "100"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
