export default [
  {
    id: 25,
    key: "comparisons/equality",
    slug: "equality",
    title: "Is the code correct?",
    objective: "Compare two text values for equality.",
    intro: ["C_EQUALITY", "C_BOOLEAN_LITERAL"],
    what: "The == operator checks whether two values are equal and produces True or False. Boolean values are Python values with capitalised names. = still assigns a value. Text comparison is case-sensitive, so Gate and gate differ.",
    goal: "Check whether a code is the word `open`.",
    steps: [
      "Read the code.",
      'Print whether it equals `"open"`.',
      'Print whether it does not equal `"open"`.',
    ],
    starter:
      "# Compare two text values for equality.\n# Write your solution below.\n",
    hints: [
      "Equality and inequality answer opposite questions about the same two text values.",
      "A common mistake: The second question is inequality, not another equality check.",
      'The key line looks like this: `print(code == "open")`',
    ],
    example: {
      code: 'code = input()\nprint(code == "open")\nprint(code != "open")',
      stdout: "False\nTrue",
      inputs: ["closed"],
    },
    practice: {
      starter:
        "# Practice: Is the code correct?\n# Write your program below.\n",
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
    goal: "Check a score against a pass mark of 60.",
    steps: [
      "Read the score (a whole number).",
      "Print whether it is 60 or more.",
      "Print whether it is more than 60.",
    ],
    starter:
      "# Distinguish inclusive and strict numeric comparisons.\n# Write your solution below.\n",
    hints: [
      "Test the boundary mentally: exactly 60 satisfies one comparison but not the other.",
      "A common mistake: The first threshold includes exactly sixty.",
      "The key line looks like this: `print(score >= 60)`",
    ],
    example: {
      code: "score = int(input())\nprint(score >= 60)\nprint(score > 60)",
      stdout: "False\nFalse",
      inputs: ["59"],
    },
    practice: {
      starter:
        "# Practice: At least the minimum\n# Write your program below.\n",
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
    goal: "Check whether a temperature is in the safe range.",
    steps: [
      "Read the temperature (a whole number).",
      "Print `True` if it is from 10 to 30, including both ends. Otherwise print `False`.",
    ],
    starter: "# Combine two bounds with and.\n# Write your solution below.\n",
    hints: [
      "Both lower and upper bounds must hold. Check each endpoint as well as a middle value.",
      "A common mistake: or would accept values that satisfy only one bound.",
      "The key line looks like this: `print(temperature >= 10 and temperature <= 30)`",
    ],
    example: {
      code: "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(inside)",
      stdout: "True",
      inputs: ["10"],
    },
    practice: {
      starter:
        "# Practice: Inside the safe range\n# Write your program below.\n",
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
    goal: "Check whether someone has a role that is allowed.",
    steps: [
      "Read the role.",
      "Print `True` if it is `guide` or `helper`. Otherwise print `False`.",
    ],
    starter:
      "# Combine independent alternatives with or.\n# Write your solution below.\n",
    hints: [
      "Compare the role separately with each permitted role, then combine the comparisons.",
      "A common mistake: A single role cannot equal two different strings at once.",
      'The key line looks like this: `print(role == "guide" or role == "helper")`',
    ],
    example: {
      code: 'role = input()\nallowed = role == "guide" or role == "helper"\nprint(allowed)',
      stdout: "True",
      inputs: ["guide"],
    },
    practice: {
      starter:
        "# Practice: Either permission is enough\n# Write your program below.\n",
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
    goal: "Check whether an item is in stock, then show the opposite.",
    steps: [
      "Read the stock (a whole number).",
      "Print whether it is more than 0.",
      "Print the opposite using `not`.",
    ],
    starter:
      "# Use not to express the opposite of a Boolean.\n# Write your solution below.\n",
    hints: [
      "Store or identify the positive-stock condition before expressing its opposite.",
      "A common mistake: The second result must reverse the first.",
      "The key line looks like this: `print(not stock > 0)`",
    ],
    example: {
      code: "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(not available)",
      stdout: "False\nTrue",
      inputs: ["0"],
    },
    practice: {
      starter: "# Practice: Reverse a condition\n# Write your program below.\n",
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
    goal: "Decide whether someone may enter.",
    steps: [
      "Read an age (whole number), a pass answer and a role.",
      "Adults (18 or over) with the pass answer `yes` may enter. A `guide` may always enter.",
      "Print `True` or `False`.",
    ],
    starter:
      "# Group a compound permission rule.\n# Write your solution below.\n",
    hints: [
      "Group the adult-and-pass rule together before combining it with the guide exception.",
      "A common mistake: The guide role is an alternative route, not another mandatory condition.",
      'The key line looks like this: `allowed = (age >= 18 and pass_code == "yes") or role == "guide"`',
    ],
    example: {
      code: 'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(allowed)',
      stdout: "True",
      inputs: ["18", "yes", "visitor"],
    },
    practice: {
      goal: "Decide whether someone may enter.",
      steps: [
        "Read an age (whole number), a pass answer and a role.",
        "Adults (18 or over) with the pass answer `yes` may enter. A `guide` may always enter.",
        "Print `True` or `False`.",
      ],
      starter:
        "# Practice: Two conditions and an exception\n# Write your program below.\n",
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
    goal: "Decide whether a trip is ready to leave.",
    steps: [
      "Read the fuel (whole number), the permit answer and the closed answer.",
      "It is ready when fuel is at least 20, the permit is `yes` and closed is not `yes`.",
      "Print `Ready:` and `True` or `False`.",
    ],
    starter:
      "# Translate a three-part readiness rule into Boolean expressions.\n# Write your solution below.\n",
    hints: [
      "Check fuel, permission and closure independently, then require all three conditions.",
      "A common mistake: Exactly twenty units meets the minimum.",
      'The key line looks like this: `ready = fuel >= 20 and permit == "yes" and closed != "yes"`',
    ],
    example: {
      code: 'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel >= 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
      stdout: "Ready: False",
      inputs: ["19", "yes", "no"],
    },
    practice: {
      starter:
        "# Practice: Checkpoint: departure readiness\n# Write your program below.\n",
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
