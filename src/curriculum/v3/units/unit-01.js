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
    what: "A variable is a name for a value. Python runs statements from top to bottom. Write revenue before the expression that uses it. Subtraction is written with -, and print shows the calculated value without quotation marks.",
    task: "A business earned 98456 and spent 45000. Store those amounts once in variables named revenue and costs. Calculate the amount left in a variable named profit, then display that value once without a label.",
    starter:
      "# Store revenue and costs, calculate their difference, and display profit.\n# Write your solution below.\n",
    criteria: [
      "A business earned 98456 and spent 45000. Store those amounts once in variables named revenue and costs. Calculate the amount left in a variable named profit, then display that value once without a label.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A variable is a name for a value. Python runs statements from top to bottom. Write revenue before the expression that uses it. Subtraction is written with -, and print shows the calculated value without quotation marks.",
      "Check this likely mistake: Adding costs overstates profit; expenses must be subtracted.",
    ],
    example: {
      code: "revenue = 62000\ncosts = 27000\nprofit = revenue - costs\nprint(profit)",
      stdout: "35000",
      inputs: [],
      explanation:
        'The first two statements store 62000 and 27000. The subtraction stores 35000 in profit. print(profit) looks up that result; printing the word "profit" would show text instead.',
    },
    practice: {
      objective:
        "Practice: Store revenue and costs, calculate their difference, and display profit.",
      brief:
        "A small business earned 71000 and spent 27000. Store both amounts in named variables, calculate the profit, and display it without a label. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: From revenue to profit\n# Write your program below.\n",
      hints: [
        "Start by storing the practice data from the brief. Decide which values are fixed and which results your program must calculate.",
        "Separate the two stored amounts from the value you calculate. Profit is what remains after expenses.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: From revenue to profit\n# Write your program below.\n",
        stdout: "44000",
        inputs: [],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    what: "input() reads one line as text. int(input()) converts a whole-number answer; float(input()) preserves a decimal part. Store the three results separately. print accepts several values and separates them with one space. Prompts are optional and are not graded.",
    task: "Read last_name, age, current_temperature in that order. Print each on its own line, then all three on one line separated by spaces. Temperature displays as a Python float.",
    starter:
      "# Read a last name, an integer age, and a decimal temperature.\n# Write your solution below.\n",
    criteria: [
      "Read last_name, age, current_temperature in that order. Print each on its own line, then all three on one line separated by spaces. Temperature displays as a Python float.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "input() reads one line as text. int(input()) converts a whole-number answer; float(input()) preserves a decimal part. Store the three results separately. print accepts several values and separates them with one space. Prompts are optional and are not graded.",
      "Check this likely mistake: Temperature may include a decimal; int cannot parse that input.",
    ],
    example: {
      code: "last_name = input()\nage = int(input())\ncurrent_temperature = float(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
      stdout: "Silva\n19\n18.25\nSilva 19 18.25",
      inputs: ["Silva", "19", "18.25"],
      explanation:
        "Silva remains text. int converts 19 to a whole number, and float preserves the decimal part of 18.25. The first three prints show separate values; the final print places them on one line with spaces.",
    },
    practice: {
      objective:
        "Practice: Read a last name, an integer age, and a decimal temperature.",
      brief:
        "Read last_name, age, current_temperature in that order. Print each on its own line, then all three on one line separated by spaces. Temperature displays as a Python float. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Text, integers, and decimals\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Keep text as text, but convert age to a whole number and temperature to a decimal before displaying them.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Text, integers, and decimals\n# Write your program below.\n",
        stdout: "Chen\n32\n27.0\nChen 32 27.0",
        inputs: ["Chen", "32", "27.0"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
            value: 27.0,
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
    what: "For integers a and b: + adds, - subtracts, * multiplies, / gives decimal division, // gives the floor quotient, % gives the remainder, and ** raises a to a power. Parentheses group an expression. The second input will be positive, so division is defined.",
    task: "Read two integers: a nonnegative first value and a positive second value. On seven separate lines, display their sum, difference, product, quotient, whole-number quotient, remainder, and the first value raised to the second. Do not add labels.",
    starter:
      "# Apply the seven arithmetic operators to two integer inputs.\n# Write your solution below.\n",
    criteria: [
      "Read two integers: a nonnegative first value and a positive second value. On seven separate lines, display their sum, difference, product, quotient, whole-number quotient, remainder, and the first value raised to the second. Do not add labels.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "For integers a and b: + adds, - subtracts, * multiplies, / gives decimal division, // gives the floor quotient, % gives the remainder, and ** raises a to a power. Parentheses group an expression. The second input will be positive, so division is defined.",
      "Check this likely mistake: The quotient and remainder answer different questions.",
    ],
    example: {
      code: "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
      stdout: "11\n7\n18\n4.5\n4\n1\n81",
      inputs: ["9", "2"],
      explanation:
        "With 9 and 2, division gives 4.5, floor division gives 4, and remainder gives 1. The last line computes 9 squared. These different results make each operator visible.",
    },
    practice: {
      objective:
        "Practice: Apply the seven arithmetic operators to two integer inputs.",
      brief:
        "Read two integers: a nonnegative first value and a positive second value. On seven separate lines, display their sum, difference, product, quotient, whole-number quotient, remainder, and the first value raised to the second. Do not add labels. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Seven arithmetic results\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Plan seven results in the required order. Compare ordinary division, whole-number division and remainder carefully.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Seven arithmetic results\n# Write your program below.\n",
        stdout: "15\n9\n36\n4.0\n4\n0\n1728",
        inputs: ["12", "3"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read two integers, numerator then nonzero denominator. Print only their quotient with exactly two decimal places.",
    starter:
      "# Divide two integers and format the result to two decimal places.\n# Write your solution below.\n",
    criteria: [
      "Read two integers, numerator then nonzero denominator. Print only their quotient with exactly two decimal places.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      'Division produces a number; formatting controls how it is displayed. In f"{result:.2f}", the f enables an expression in braces, the colon starts the format, and .2f requests exactly two digits after the decimal point. Formatting rounds the display, without changing the stored value.',
      "Check this likely mistake: One decimal place fails the explicit two-place display requirement.",
    ],
    example: {
      code: 'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.2f}")',
      stdout: "1.25",
      inputs: ["5", "4"],
      explanation:
        "The input values 5 and 4 produce the numeric quotient 1.25. The format after the colon controls two displayed decimal places; it does not perform another division.",
    },
    practice: {
      objective:
        "Practice: Divide two integers and format the result to two decimal places.",
      brief:
        "Read two integers, numerator then nonzero denominator. Print only their quotient with exactly two decimal places. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Exactly two decimal places\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Calculate the numeric quotient before choosing how many decimal places to display.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Exactly two decimal places\n# Write your program below.\n",
        stdout: "1.38",
        inputs: ["11", "8"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read a decimal USD amount. Store rates 3.67 for dirham and 0.72 for pounds. Print Dirham: followed by the converted amount, then Pounds: followed by its amount, each with one decimal place.",
    starter:
      "# Convert a dollar amount with two stored exchange rates.\n# Write your solution below.\n",
    criteria: [
      "Read a decimal USD amount. Store rates 3.67 for dirham and 0.72 for pounds. Print Dirham: followed by the converted amount, then Pounds: followed by its amount, each with one decimal place.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A conversion multiplies an amount by a rate. Store each rate under a descriptive name, then calculate both outputs from the same input. The fixed rates here are exercise data, not live financial advice. The .1f format keeps exactly one decimal digit, including a trailing zero.",
      "Check this likely mistake: Each currency needs its own rate.",
    ],
    example: {
      code: 'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * pound_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
      stdout: "Dirham: 91.8\nPounds: 18.0",
      inputs: ["25"],
      explanation:
        "For the example input 25, each currency is calculated from the same dollar amount using its own rate. The displayed dirham result rounds to 91.8 and pounds to 18.0.",
    },
    practice: {
      objective:
        "Practice: Convert a dollar amount with two stored exchange rates.",
      brief:
        "Read a decimal USD amount. Store rates 3.67 for dirham and 0.72 for pounds. Print Dirham: followed by the converted amount, then Pounds: followed by its amount, each with one decimal place. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: A two-currency converter\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Keep the two exchange rates separate and apply each to the same dollar amount.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: A two-currency converter\n# Write your program below.\n",
        stdout: "Dirham: 45.9\nPounds: 9.0",
        inputs: ["12.5"],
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
