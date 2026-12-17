export default [
  {
    id: 25,
    key: "comparisons/equality",
    slug: "equality",
    title: "Is the code correct?",
    objective: "Compare two text values for equality.",
    intro: ["C_EQUALITY", "C_BOOLEAN_LITERAL"],
    what: "The == operator checks whether two values are equal and produces True or False. Boolean values are Python values with capitalised names. = still assigns a value. Text comparison is case-sensitive, so Gate and gate differ.",
    task: 'Read a text code. Print whether it equals "open", then whether it does not equal "open", on two lines.',
    starter:
      "# Compare two text values for equality.\n# Write your solution below.\n",
    criteria: [
      'Read a text code. Print whether it equals "open", then whether it does not equal "open", on two lines.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "The == operator checks whether two values are equal and produces True or False. Boolean values are Python values with capitalised names. = still assigns a value. Text comparison is case-sensitive, so Gate and gate differ.",
      "Check this likely mistake: The second question is inequality, not another equality check.",
    ],
    example: {
      code: 'code = input()\nprint(code == "open")\nprint(code != "open")',
      stdout: "False\nTrue",
      inputs: ["closed"],
      explanation:
        "Follow the example in order. It reads closed. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Compare two text values for equality.",
      brief:
        'Read a text code. Print whether it equals "open", then whether it does not equal "open", on two lines. Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Is the code correct?\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Equality and inequality answer opposite questions about the same two text values.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Is the code correct?\n# Write your program below.\n",
        stdout: "False\nTrue",
        inputs: ["Open"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["open"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True\nFalse",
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
        inputs: ["closed"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False\nTrue",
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
        inputs: ["Open"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False\nTrue",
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
      inputs: ["Open"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False\nTrue",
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
      inputs: ["closed"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False\nTrue",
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
        kind: "operator",
        node: "Compare",
        operator: "Eq",
      },
      {
        kind: "operator",
        node: "Compare",
        operator: "NotEq",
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
    ],
  },
  {
    id: 26,
    key: "comparisons/threshold",
    slug: "threshold",
    title: "At least the minimum",
    objective: "Distinguish inclusive and strict numeric comparisons.",
    intro: ["C_ORDERING"],
    what: "A threshold often includes its exact boundary. score >= 60 is true at 60; score > 60 is false there. Test one value below, at, and above the boundary. A comparison calculates a Boolean without choosing a branch yet.",
    task: "Read an integer score. Print whether it is at least 60, then whether it is strictly above 60.",
    starter:
      "# Distinguish inclusive and strict numeric comparisons.\n# Write your solution below.\n",
    criteria: [
      "Read an integer score. Print whether it is at least 60, then whether it is strictly above 60.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A threshold often includes its exact boundary. score >= 60 is true at 60; score > 60 is false there. Test one value below, at, and above the boundary. A comparison calculates a Boolean without choosing a branch yet.",
      "Check this likely mistake: The first threshold includes exactly sixty.",
    ],
    example: {
      code: "score = int(input())\nprint(score >= 60)\nprint(score > 60)",
      stdout: "False\nFalse",
      inputs: ["59"],
      explanation:
        "Follow the example in order. It reads 59. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Distinguish inclusive and strict numeric comparisons.",
      brief:
        "Read an integer score. Print whether it is at least 60, then whether it is strictly above 60. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: At least the minimum\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Test the boundary mentally: exactly 60 satisfies one comparison but not the other.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: At least the minimum\n# Write your program below.\n",
        stdout: "True\nFalse",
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
        inputs: ["60"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True\nFalse",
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
        inputs: ["59"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False\nFalse",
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
        inputs: ["61"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True\nTrue",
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
          value: "True\nFalse",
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
      inputs: ["59"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False\nFalse",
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
    ],
  },
  {
    id: 27,
    key: "comparisons/range",
    slug: "range",
    title: "Inside the safe range",
    objective: "Combine two bounds with and.",
    intro: ["C_BOOLEAN_AND"],
    what: "and produces True only when both conditions are true. To check an inclusive interval, compare the value with the lower bound and the upper bound separately. A value can pass one bound and still fail the other.",
    task: "Read an integer temperature. Print True exactly when it is between 10 and 30 inclusive; otherwise print False.",
    starter: "# Combine two bounds with and.\n# Write your solution below.\n",
    criteria: [
      "Read an integer temperature. Print True exactly when it is between 10 and 30 inclusive; otherwise print False.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "and produces True only when both conditions are true. To check an inclusive interval, compare the value with the lower bound and the upper bound separately. A value can pass one bound and still fail the other.",
      "Check this likely mistake: or would accept values that satisfy only one bound.",
    ],
    example: {
      code: "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(inside)",
      stdout: "True",
      inputs: ["10"],
      explanation:
        "Follow the example in order. It reads 10. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Combine two bounds with and.",
      brief:
        "Read an integer temperature. Print True exactly when it is between 10 and 30 inclusive; otherwise print False. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Inside the safe range\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Both lower and upper bounds must hold. Check each endpoint as well as a middle value.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Inside the safe range\n# Write your program below.\n",
        stdout: "False",
        inputs: ["31"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["20"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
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
        inputs: ["10"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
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
        inputs: ["31"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False",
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
      inputs: ["31"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False",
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
      inputs: ["10"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "True",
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
    ],
  },
  {
    id: 28,
    key: "comparisons/either",
    slug: "either",
    title: "Either permission is enough",
    objective: "Combine independent alternatives with or.",
    intro: ["C_BOOLEAN_OR"],
    what: 'or is true if either condition is true, including when both are true. Repeat the complete comparison on each side: role == "guide" or role == "helper". A bare nonempty string is not a second comparison.',
    task: 'Read a role. Print whether it is exactly "guide" or "helper".',
    starter:
      "# Combine independent alternatives with or.\n# Write your solution below.\n",
    criteria: [
      'Read a role. Print whether it is exactly "guide" or "helper".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      'or is true if either condition is true, including when both are true. Repeat the complete comparison on each side: role == "guide" or role == "helper". A bare nonempty string is not a second comparison.',
      "Check this likely mistake: A single role cannot equal two different strings at once.",
    ],
    example: {
      code: 'role = input()\nallowed = role == "guide" or role == "helper"\nprint(allowed)',
      stdout: "True",
      inputs: ["guide"],
      explanation:
        "Follow the example in order. It reads guide. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Combine independent alternatives with or.",
      brief:
        'Read a role. Print whether it is exactly "guide" or "helper". Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Either permission is enough\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Compare the role separately with each permitted role, then combine the comparisons.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Either permission is enough\n# Write your program below.\n",
        stdout: "True",
        inputs: ["helper"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["helper"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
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
        inputs: ["guide"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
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
        inputs: ["visitor"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False",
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
      inputs: ["helper"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "True",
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
      inputs: ["guide"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "True",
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
        kind: "node",
        node: "Compare",
        min: 1,
      },
      {
        kind: "operator",
        node: "BoolOp",
        operator: "Or",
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
    ],
  },
  {
    id: 29,
    key: "comparisons/negation",
    slug: "negation",
    title: "Reverse a condition",
    objective: "Use not to express the opposite of a Boolean.",
    intro: ["C_BOOLEAN_NOT"],
    what: "not reverses True to False and False to True. Parenthesise a compound condition when negating the whole expression. This keeps the scope clear: not (a and b) differs from (not a) and b.",
    task: "Read an integer stock. Print whether stock is positive, then whether that positive-stock condition is false.",
    starter:
      "# Use not to express the opposite of a Boolean.\n# Write your solution below.\n",
    criteria: [
      "Read an integer stock. Print whether stock is positive, then whether that positive-stock condition is false.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "not reverses True to False and False to True. Parenthesise a compound condition when negating the whole expression. This keeps the scope clear: not (a and b) differs from (not a) and b.",
      "Check this likely mistake: The second result must reverse the first.",
    ],
    example: {
      code: "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(not available)",
      stdout: "False\nTrue",
      inputs: ["0"],
      explanation:
        "Follow the example in order. It reads 0. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use not to express the opposite of a Boolean.",
      brief:
        "Read an integer stock. Print whether stock is positive, then whether that positive-stock condition is false. Write the program yourself, then run it with the practice sample below.",
      starter: "# Practice: Reverse a condition\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Store or identify the positive-stock condition before expressing its opposite.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Reverse a condition\n# Write your program below.\n",
        stdout: "False\nTrue",
        inputs: ["-2"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True\nFalse",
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
        inputs: ["0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False\nTrue",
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
        inputs: ["-2"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False\nTrue",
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
      inputs: ["-2"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False\nTrue",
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
      inputs: ["0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "False\nTrue",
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
        node: "Compare",
        min: 1,
      },
      {
        kind: "operator",
        node: "UnaryOp",
        operator: "Not",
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
    ],
  },
  {
    id: 30,
    key: "comparisons/compound",
    slug: "compound",
    title: "Two conditions and an exception",
    objective: "Group a compound permission rule.",
    intro: [],
    what: "Parentheses communicate the parts of a rule. A visitor may qualify through the regular route or through an exception. Translate each phrase to its own comparison, then combine them. Trace the case where only the exception succeeds.",
    task: 'Read integer age, text pass_code, text role. Print whether (age>=18 and pass_code=="yes") or role=="guide".',
    starter:
      "# Group a compound permission rule.\n# Write your solution below.\n",
    criteria: [
      'Read integer age, text pass_code, text role. Print whether (age>=18 and pass_code=="yes") or role=="guide".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Parentheses communicate the parts of a rule. A visitor may qualify through the regular route or through an exception. Translate each phrase to its own comparison, then combine them. Trace the case where only the exception succeeds.",
      "Check this likely mistake: The guide role is an alternative route, not another mandatory condition.",
    ],
    example: {
      code: 'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(allowed)',
      stdout: "True",
      inputs: ["18", "yes", "visitor"],
      explanation:
        "Follow the example in order. It reads 18, yes, visitor. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Group a compound permission rule.",
      brief:
        "Read an integer age, a pass response, and a role. Access is allowed for an adult aged at least 18 with a pass response of yes, or for anyone whose role is guide. Display the Boolean result. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Two conditions and an exception\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Group the adult-and-pass rule together before combining it with the guide exception.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Two conditions and an exception\n# Write your program below.\n",
        stdout: "True",
        inputs: ["17", "no", "guide"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["17", "no", "guide"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["18", "yes", "visitor"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "True",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["18", "no", "visitor"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "False",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["17", "no", "guide"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "True",
        },
        {
          type: "inputsConsumed",
          count: 3,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["18", "yes", "visitor"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "True",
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
        node: "Compare",
        min: 1,
      },
      {
        kind: "operator",
        node: "BoolOp",
        operator: "And",
      },
      {
        kind: "operator",
        node: "BoolOp",
        operator: "Or",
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
    ],
  },
  {
    id: 31,
    key: "comparisons/readiness",
    slug: "readiness",
    title: "Checkpoint: departure readiness",
    objective:
      "Translate a three-part readiness rule into Boolean expressions.",
    intro: [],
    what: "Build a rule from named intermediate conditions so it can be inspected. Readiness here means enough fuel, a valid permit, and no closure. Each term has a clear boundary; testing those boundaries exposes mistakes before decisions are added.",
    task: 'Read integer fuel, text permit, text closed. Print Ready: and the Boolean for fuel>=20 and permit=="yes" and closed!="yes".',
    starter:
      "# Translate a three-part readiness rule into Boolean expressions.\n# Write your solution below.\n",
    criteria: [
      'Read integer fuel, text permit, text closed. Print Ready: and the Boolean for fuel>=20 and permit=="yes" and closed!="yes".',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Build a rule from named intermediate conditions so it can be inspected. Readiness here means enough fuel, a valid permit, and no closure. Each term has a clear boundary; testing those boundaries exposes mistakes before decisions are added.",
      "Check this likely mistake: Exactly twenty units meets the minimum.",
    ],
    example: {
      code: 'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel >= 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
      stdout: "Ready: False",
      inputs: ["19", "yes", "no"],
      explanation:
        "Follow the example in order. It reads 19, yes, no. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Translate a three-part readiness rule into Boolean expressions.",
      brief:
        "Read an integer fuel amount, a permit response, and a closed response. The trip is ready only with at least 20 units of fuel, a yes permit, and a closed response other than yes. Display Ready: followed by the Boolean result. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Checkpoint: departure readiness\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Check fuel, permission and closure independently, then require all three conditions.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Checkpoint: departure readiness\n# Write your program below.\n",
        stdout: "Ready: True",
        inputs: ["20", "yes", "no"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["20", "yes", "no"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Ready: True",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["19", "yes", "no"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Ready: False",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["30", "yes", "yes"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Ready: False",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["20", "yes", "no"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Ready: True",
        },
        {
          type: "inputsConsumed",
          count: 3,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["19", "yes", "no"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Ready: False",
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
        node: "Compare",
        min: 1,
      },
      {
        kind: "operator",
        node: "BoolOp",
        operator: "And",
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
    ],
  },
];
