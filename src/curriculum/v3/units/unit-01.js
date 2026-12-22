export default [
  {
    id: 1,
    key: "variables-input/profit",
    slug: "profit",
    title: "From revenue to profit",
    objective:
      "Store revenue and costs, calculate their difference, and display profit.",
    intro: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
    ],
    what: "A variable is a name for a value. Python runs your code from top to bottom, one line at a time.",
    goal: "Work out how much money a business kept after paying its costs.",
    steps: [
      "Store `98456` in `revenue` and `45000` in `costs`.",
      "Subtract to get `profit`.",
      "Print `profit`.",
    ],
    starter:
      "# Store revenue and costs, calculate their difference, and display profit.\n# Write your solution below.\n",
    hints: [
      "Separate the two stored amounts from the value you calculate. Profit is what remains after expenses.",
      "A common mistake: Adding costs overstates profit; expenses must be subtracted.",
      "The key line looks like this: `profit = revenue - costs`",
    ],
    example: {
      code: "revenue = 62000\ncosts = 27000\nprofit = revenue - costs\nprint(profit)",
      stdout: "35000",
      inputs: [],
      explanation:
        "`profit` holds `62000 - 27000`, so `print(profit)` shows 35000.",
    },
    practice: {
      goal: "Work out the profit of a small business.",
      steps: [
        "Store `71000` in `revenue` and `27000` in `costs`.",
        "Subtract to get `profit`.",
        "Print `profit`.",
      ],
      starter:
        "# Practice: From revenue to profit\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "53456",
          },
          {
            type: "inputsConsumed",
            count: 0,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: [],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "44000",
        },
        {
          type: "inputsConsumed",
          count: 0,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: [],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "35000",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "node",
        node: "Assign",
        min: 2,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Sub",
      },
    ],
    require: [
      {
        kind: "operator",
        node: "BinOp",
        operator: "Sub",
      },
      {
        kind: "assignment",
        target: "revenue",
        min: 1,
        max: 1,
      },
      {
        kind: "assignment",
        target: "costs",
        min: 1,
        max: 1,
      },
      {
        kind: "assignment",
        target: "profit",
        min: 1,
        max: 1,
      },
      {
        kind: "call",
        name: "print",
        min: 1,
        max: 1,
      },
    ],
    lab: "Lab 2, task 1",
    sourceFeatures: [
      "C_PRINT",
      "C_STRING_LITERAL",
      "C_INTEGER_LITERAL",
      "C_NAME",
      "C_ASSIGNMENT",
      "C_ADD_SUB",
      "C_COMMENT",
    ],
  },
  {
    id: 2,
    key: "variables-input/typed-input",
    slug: "typed-input",
    title: "Text, integers, and decimals",
    objective: "Read a last name, an integer age, and a decimal temperature.",
    intro: [
      "C_INPUT",
      "C_INT_CONVERSION",
      "C_FLOAT_CONVERSION",
      "C_DECIMAL_LITERAL",
    ],
    what: "`input()` reads one answer as text. Use `int()` to turn it into a whole number, or `float()` to turn it into a decimal number.",
    goal: "Read three facts about a person, then print them back.",
    steps: [
      "Read a last name (text), an age (whole number) and a temperature (decimal), in that order.",
      "Print each one on its own line.",
      "Print all three again on one line, separated by spaces.",
    ],
    starter:
      "# Read a last name, an integer age, and a decimal temperature.\n# Write your solution below.\n",
    hints: [
      "Keep text as text, but convert age to a whole number and temperature to a decimal before displaying them.",
      "A common mistake: Temperature may include a decimal; int cannot parse that input.",
      "The key line looks like this: `temperature = float(input())`",
    ],
    example: {
      code: "last_name = input()\nage = int(input())\ncurrent_temperature = float(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
      stdout: "Silva\n19\n18.25\nSilva 19 18.25",
      inputs: ["Silva", "19", "18.25"],
      explanation:
        "The name stays text, 19 becomes a whole number and 18.25 keeps its decimals. The last `print` puts all three on one line.",
    },
    practice: {
      starter:
        "# Practice: Text, integers, and decimals\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["Khan", "21", "23.5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Khan\n21\n23.5\nKhan 21 23.5",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
          {
            type: "namespaceValue",
            path: "last_name",
            value: "Khan",
          },
          {
            type: "namespaceValue",
            path: "age",
            value: 21,
          },
          {
            type: "namespaceValue",
            path: "current_temperature",
            value: 23.5,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["Silva", "19", "18.25"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Silva\n19\n18.25\nSilva 19 18.25",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
          {
            type: "namespaceValue",
            path: "last_name",
            value: "Silva",
          },
          {
            type: "namespaceValue",
            path: "age",
            value: 19,
          },
          {
            type: "namespaceValue",
            path: "current_temperature",
            value: 18.25,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["Chen", "32", "27.0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Chen\n32\n27.0\nChen 32 27.0",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
          {
            type: "namespaceValue",
            path: "last_name",
            value: "Chen",
          },
          {
            type: "namespaceValue",
            path: "age",
            value: 32,
          },
          {
            type: "namespaceValue",
            path: "current_temperature",
            value: 27,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["Chen", "32", "27.0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Chen\n32\n27.0\nChen 32 27.0",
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
      inputs: ["Silva", "19", "18.25"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Silva\n19\n18.25\nSilva 19 18.25",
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
        kind: "call",
        name: "float",
        min: 1,
      },
    ],
    require: [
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
        kind: "call",
        name: "float",
        min: 1,
      },
      {
        kind: "assignment",
        target: "last_name",
        min: 1,
      },
      {
        kind: "assignment",
        target: "age",
        min: 1,
      },
      {
        kind: "assignment",
        target: "current_temperature",
        min: 1,
      },
    ],
    lab: "Lab 2, task 2",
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
    ],
  },
  {
    id: 3,
    key: "variables-input/operators",
    slug: "operators",
    title: "Seven arithmetic results",
    objective: "Apply the seven arithmetic operators to two integer inputs.",
    intro: ["C_MULT_DIV_GROUP", "C_FLOOR_DIVISION", "C_MODULO", "C_POWER"],
    what: "Python has seven number operators. `/` always gives a decimal answer. `//` gives the whole part, `%` gives what is left over, and `**` means “to the power of”.",
    goal: "Read two whole numbers and show seven calculations with them.",
    steps: [
      "Read the first number, then the second.",
      "Print these on seven lines, using `first` and `second`: `+`, `-`, `*`, `/`, `//`, `%`, `**`.",
      "Print only the results, with no labels.",
    ],
    starter:
      "# Apply the seven arithmetic operators to two integer inputs.\n# Write your solution below.\n",
    hints: [
      "Plan seven results in the required order. Compare ordinary division, whole-number division and remainder carefully.",
      "A common mistake: The quotient and remainder answer different questions.",
      "The key line looks like this: `print(first // second)`",
    ],
    example: {
      code: "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
      stdout: "11\n7\n18\n4.5\n4\n1\n81",
      inputs: ["9", "2"],
      explanation:
        "With 9 and 2, `/` gives 4.5, `//` gives 4 and `%` gives 1. The last line works out 9 squared.",
    },
    practice: {
      starter:
        "# Practice: Seven arithmetic results\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["7", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "12\n2\n35\n1.4\n1\n2\n16807",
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
            value: "11\n7\n18\n4.5\n4\n1\n81",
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
        inputs: ["12", "3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "15\n9\n36\n4.0\n4\n0\n1728",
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
      inputs: ["12", "3"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "15\n9\n36\n4.0\n4\n0\n1728",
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
          value: "11\n7\n18\n4.5\n4\n1\n81",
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
        kind: "operator",
        node: "BinOp",
        operator: "Add",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Sub",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Mult",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Div",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "FloorDiv",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Mod",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Pow",
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: "Lab 2, task 3",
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
    ],
  },
  {
    id: 4,
    key: "variables-input/decimal-division",
    slug: "decimal-division",
    title: "Exactly two decimal places",
    objective:
      "Divide two integers and format the result to two decimal places.",
    intro: ["C_F_STRING", "C_NUMBER_FORMAT"],
    what: 'Division produces a number; formatting controls how it is displayed. In f"{result:.2f}", the f enables an expression in braces, the colon starts the format, and .2f requests exactly two digits after the decimal point. Formatting rounds the display, without changing the stored value.',
    goal: "Divide one whole number by another and show two decimal places.",
    steps: [
      "Read the top number, then the bottom number.",
      "Divide the first by the second.",
      "Print the answer with two decimal places.",
    ],
    starter:
      "# Divide two integers and format the result to two decimal places.\n# Write your solution below.\n",
    hints: [
      "Calculate the numeric quotient before choosing how many decimal places to display.",
      "A common mistake: One decimal place fails the explicit two-place display requirement.",
      'The key line looks like this: `print(f"{result:.2f}")`',
    ],
    example: {
      code: 'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.2f}")',
      stdout: "1.25",
      inputs: ["5", "4"],
      explanation:
        "The input values 5 and 4 produce the numeric quotient 1.25. The format after the colon controls two displayed decimal places; it does not perform another division.",
    },
    practice: {
      starter:
        "# Practice: Exactly two decimal places\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["7", "3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2.33",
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
        inputs: ["5", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1.25",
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
        inputs: ["11", "8"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1.38",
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
      inputs: ["11", "8"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1.38",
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
      inputs: ["5", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1.25",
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
    lab: "Lab 2, task 4",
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
    ],
  },
  {
    id: 5,
    key: "variables-input/currency",
    slug: "currency",
    title: "A two-currency converter",
    objective: "Convert a dollar amount with two stored exchange rates.",
    intro: [],
    what: "A conversion multiplies an amount by a rate. Store each rate under a descriptive name, then calculate both outputs from the same input. The fixed rates here are exercise data, not live financial advice. The .1f format keeps exactly one decimal digit, including a trailing zero.",
    goal: "Convert US dollars into dirhams and pounds.",
    steps: [
      "Read an amount in dollars (a decimal).",
      "Multiply it by `3.67` for dirhams and by `0.72` for pounds.",
      "Print `Dirham:` and `Pounds:` lines, each with one decimal place.",
    ],
    starter:
      "# Convert a dollar amount with two stored exchange rates.\n# Write your solution below.\n",
    hints: [
      "Keep the two exchange rates separate and apply each to the same dollar amount.",
      "A common mistake: Each currency needs its own rate.",
      'The key line looks like this: `print(f"Dirham: {usd * 3.67:.1f}")`',
    ],
    example: {
      code: 'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * pound_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
      stdout: "Dirham: 91.8\nPounds: 18.0",
      inputs: ["25"],
      explanation:
        "For the example input 25, each currency is calculated from the same dollar amount using its own rate. The displayed dirham result rounds to 91.8 and pounds to 18.0.",
    },
    practice: {
      starter:
        "# Practice: A two-currency converter\n# Write your program below.\n",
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
            value: "Dirham: 367.0\nPounds: 72.0",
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
        inputs: ["25"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Dirham: 91.8\nPounds: 18.0",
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
        inputs: ["12.5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Dirham: 45.9\nPounds: 9.0",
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
      inputs: ["12.5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Dirham: 45.9\nPounds: 9.0",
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
      inputs: ["25"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Dirham: 91.8\nPounds: 18.0",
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
        kind: "operator",
        node: "BinOp",
        operator: "Mult",
      },
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: "Lab 2, task 5",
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
    ],
  },
];
