export default [
  {
    id: 49,
    key: "for-loops/zero-range",
    slug: "zero-range",
    title: "Repeat a known number of times",
    objective: "Use range(stop) with a for loop.",
    intro: ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"],
    what: "for takes each value produced by range in order. range(3) produces 0, 1, 2: it starts at zero and stops before three. Python advances the loop variable automatically, so a manual counter update is unnecessary.",
    task: "Read integer count from 0 to 6. Print the numbers produced by range(count), one per line.",
    starter:
      "# Use range(stop) with a for loop.\n# Write your solution below.\n",
    criteria: [
      "Read integer count from 0 to 6. Print the numbers produced by range(count), one per line.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "for takes each value produced by range in order. range(3) produces 0, 1, 2: it starts at zero and stops before three. Python advances the loop variable automatically, so a manual counter update is unnecessary.",
      "Check this likely mistake: The stop value itself is excluded.",
    ],
    example: {
      code: "count = int(input())\nfor number in range(count):\n    print(number)",
      stdout: "0\n1",
      inputs: ["2"],
      explanation:
        "range(2) supplies zero and then one. The body runs twice, and Python advances the loop variable without a manual increment.",
    },
    practice: {
      objective: "Practice: Use range(stop) with a for loop.",
      brief:
        "Read integer count from 0 to 6. Print the numbers produced by range(count), one per line. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Repeat a known number of times\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Think about the first number and the excluded stop used by a one-argument range.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Repeat a known number of times\n# Write your program below.\n",
        stdout: "0\n1\n2\n3\n4",
        inputs: ["5"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "0\n1\n2",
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
        inputs: ["1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "0",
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
        inputs: ["5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "0\n1\n2\n3\n4",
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
      inputs: ["5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "0\n1\n2\n3\n4",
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
      inputs: ["2"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "0\n1",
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
        node: "For",
        min: 1,
      },
      {
        kind: "call",
        name: "range",
        min: 1,
      },
    ],
    require: [
      {
        kind: "node",
        node: "For",
        min: 1,
      },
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
    ],
  },
  {
    id: 50,
    key: "for-loops/start-stop",
    slug: "start-stop",
    title: "Choose both range boundaries",
    objective: "Use a start value and an exclusive stop.",
    intro: ["C_RANGE_MULTI_ARGUMENT"],
    what: "range(start, stop) begins at start and stops just before stop. To include an intended last integer, use last+1 as the stop. This makes an inclusive task requirement and an exclusive Python tool work together.",
    task: "Read integers first and last, with first<=last. Print all integers from first through last inclusive using range.",
    starter:
      "# Use a start value and an exclusive stop.\n# Write your solution below.\n",
    criteria: [
      "Read integers first and last, with first<=last. Print all integers from first through last inclusive using range.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "range(start, stop) begins at start and stops just before stop. To include an intended last integer, use last+1 as the stop. This makes an inclusive task requirement and an exclusive Python tool work together.",
      "Check this likely mistake: Without the extra one, the final number is omitted.",
    ],
    example: {
      code: "first = int(input())\nlast = int(input())\nfor number in range(first, last + 1):\n    print(number)",
      stdout: "1",
      inputs: ["1", "1"],
      explanation:
        "Follow the example in order. It reads 1, 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use a start value and an exclusive stop.",
      brief:
        "Read integers first and last, with first<=last. Print all integers from first through last inclusive using range. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Choose both range boundaries\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "The requested final value is inclusive, while a range’s stop is excluded.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Choose both range boundaries\n# Write your program below.\n",
        stdout: "7\n8\n9",
        inputs: ["7", "9"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3", "6"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "3\n4\n5\n6",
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
        inputs: ["1", "1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1",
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
        inputs: ["7", "9"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "7\n8\n9",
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
      inputs: ["7", "9"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "7\n8\n9",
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
      inputs: ["1", "1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1",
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
        node: "For",
        min: 1,
      },
      {
        kind: "call",
        name: "range",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 51,
    key: "for-loops/squares",
    slug: "squares",
    title: "A short square table",
    objective: "Transform each value produced by a range.",
    intro: [],
    what: "The loop variable is a normal value that can be used in an expression. Calculate its square on each iteration and show both the original and transformed values. The print statement belongs inside the loop so every row appears.",
    task: "Read n from 1 to 6. For each number from 1 through n, print number followed by its square separated by one space.",
    starter:
      "# Transform each value produced by a range.\n# Write your solution below.\n",
    criteria: [
      "Read n from 1 to 6. For each number from 1 through n, print number followed by its square separated by one space.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "The loop variable is a normal value that can be used in an expression. Calculate its square on each iteration and show both the original and transformed values. The print statement belongs inside the loop so every row appears.",
      "Check this likely mistake: Squaring and doubling agree at two but not at other values.",
    ],
    example: {
      code: "n = int(input())\nfor number in range(1, n + 1):\n    print(number, number ** 2)",
      stdout: "1 1",
      inputs: ["1"],
      explanation:
        "Follow the example in order. It reads 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Transform each value produced by a range.",
      brief:
        "Read n from 1 to 6. For each number from 1 through n, print number followed by its square separated by one space. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: A short square table\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Use the loop’s current value both as the displayed number and as the input to the square calculation.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: A short square table\n# Write your program below.\n",
        stdout: "1 1\n2 4\n3 9\n4 16\n5 25",
        inputs: ["5"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1\n2 4\n3 9",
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
        inputs: ["1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1",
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
        inputs: ["5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1\n2 4\n3 9\n4 16\n5 25",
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
      inputs: ["5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1 1\n2 4\n3 9\n4 16\n5 25",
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
      inputs: ["1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1 1",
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
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 52,
    key: "for-loops/even-filter",
    slug: "even-filter",
    title: "Select even values from a range",
    objective: "Place a decision inside a for loop.",
    intro: [],
    what: "A loop visits candidates and a decision selects which candidates produce output. Test number%2==0 inside the loop. The print is indented again because it belongs to both the loop and the conditional branch.",
    task: "Read integer n from 2 to 10. Print only the even integers from 1 through n, one per line.",
    starter:
      "# Place a decision inside a for loop.\n# Write your solution below.\n",
    criteria: [
      "Read integer n from 2 to 10. Print only the even integers from 1 through n, one per line.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A loop visits candidates and a decision selects which candidates produce output. Test number%2==0 inside the loop. The print is indented again because it belongs to both the loop and the conditional branch.",
      "Check this likely mistake: The filter must keep even candidates.",
    ],
    example: {
      code: "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 0:\n        print(number)",
      stdout: "2",
      inputs: ["2"],
      explanation:
        "Follow the example in order. It reads 2. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Place a decision inside a for loop.",
      brief:
        "Read integer n from 2 to 10. Print only the even integers from 1 through n, one per line. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Select even values from a range\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Visit the candidate numbers and print only those satisfying the even-number condition.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Select even values from a range\n# Write your program below.\n",
        stdout: "2\n4\n6\n8",
        inputs: ["9"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["6"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2\n4\n6",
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
        inputs: ["2"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2",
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
        inputs: ["9"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2\n4\n6\n8",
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
      inputs: ["9"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "2\n4\n6\n8",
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
      inputs: ["2"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "2",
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
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 53,
    key: "for-loops/product",
    slug: "product",
    title: "Build a factorial product",
    objective: "Use one as the starting value for multiplication.",
    intro: [],
    what: "For multiplication, the accumulator starts at one because multiplying by one leaves a value unchanged. Starting at zero would force every later product to remain zero. Factorial n! means the product 1*2*...*n; 0! is defined as one.",
    task: "Read integer n from 0 to 7. Calculate its factorial with a for loop and print Factorial: and the result.",
    starter:
      "# Use one as the starting value for multiplication.\n# Write your solution below.\n",
    criteria: [
      "Read integer n from 0 to 7. Calculate its factorial with a for loop and print Factorial: and the result.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "For multiplication, the accumulator starts at one because multiplying by one leaves a value unchanged. Starting at zero would force every later product to remain zero. Factorial n! means the product 1*2*...*n; 0! is defined as one.",
      "Check this likely mistake: Zero is not the identity for multiplication.",
    ],
    example: {
      code: 'n = int(input())\nproduct = 1\nfor number in range(1, n + 1):\n    product = product * number\nprint("Factorial:", product)',
      stdout: "Factorial: 1",
      inputs: ["0"],
      explanation:
        "Follow the example in order. It reads 0. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use one as the starting value for multiplication.",
      brief:
        "Read integer n from 0 to 7. Calculate its factorial with a for loop and print Factorial: and the result. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Build a factorial product\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Choose an initial accumulator that preserves multiplication, including when the loop has no iterations.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Build a factorial product\n# Write your program below.\n",
        stdout: "Factorial: 120",
        inputs: ["5"],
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
            value: "Factorial: 24",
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
            value: "Factorial: 1",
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
        inputs: ["5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Factorial: 120",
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
      inputs: ["5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Factorial: 120",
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
          value: "Factorial: 1",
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
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 54,
    key: "for-loops/fixed-readings",
    slug: "fixed-readings",
    title: "Average a known number of readings",
    objective: "Read and add a fixed number of inputs inside a loop.",
    intro: [],
    what: "Read the count first so the for loop knows how many measurements to request. Add each reading to a total. The count is positive in this mission, so division is defined. Display the average only after all readings have been included.",
    task: "Read integer count from 1 to 5, then count floats. Print Average: with two decimals.",
    starter:
      "# Read and add a fixed number of inputs inside a loop.\n# Write your solution below.\n",
    criteria: [
      "Read integer count from 1 to 5, then count floats. Print Average: with two decimals.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Read the count first so the for loop knows how many measurements to request. Add each reading to a total. The count is positive in this mission, so division is defined. Display the average only after all readings have been included.",
      "Check this likely mistake: An accumulator must retain earlier readings.",
    ],
    example: {
      code: 'count = int(input())\ntotal = 0\nfor index in range(count):\n    reading = float(input())\n    total += reading\naverage = total / count\nprint(f"Average: {average:.2f}")',
      stdout: "Average: 7.50",
      inputs: ["1", "7.5"],
      explanation:
        "Follow the example in order. It reads 1, 7.5. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Read and add a fixed number of inputs inside a loop.",
      brief:
        "Read integer count from 1 to 5, then count floats. Print Average: with two decimals. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Average a known number of readings\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Read exactly the requested number of measurements inside the loop, then divide by that count.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Average a known number of readings\n# Write your program below.\n",
        stdout: "Average: 15.00",
        inputs: ["2", "10", "20"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3", "2", "4", "9"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 5.00",
          },
          {
            type: "inputsConsumed",
            count: 4,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["1", "7.5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 7.50",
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
        inputs: ["2", "10", "20"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 15.00",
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
      inputs: ["2", "10", "20"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Average: 15.00",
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
      inputs: ["1", "7.5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Average: 7.50",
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
      {
        kind: "node",
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 55,
    key: "for-loops/grid",
    slug: "grid",
    title: "Rows inside rows",
    objective: "Use a bounded nested loop to visit pairs.",
    intro: [],
    what: "A nested loop completes its full inner range for each outer value. Think of the outer variable as a row and the inner variable as a column. With r rows and c columns, the print runs r*c times. Keep both dimensions small when checking the output.",
    task: "Read rows and columns, each from 1 to 3. Print every pair row column, one pair per line, using one-based numbers and row-first order.",
    starter:
      "# Use a bounded nested loop to visit pairs.\n# Write your solution below.\n",
    criteria: [
      "Read rows and columns, each from 1 to 3. Print every pair row column, one pair per line, using one-based numbers and row-first order.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A nested loop completes its full inner range for each outer value. Think of the outer variable as a row and the inner variable as a column. With r rows and c columns, the print runs r*c times. Keep both dimensions small when checking the output.",
      "Check this likely mistake: The last column is required on every row.",
    ],
    example: {
      code: "rows = int(input())\ncolumns = int(input())\nfor row in range(1, rows + 1):\n    for column in range(1, columns + 1):\n        print(row, column)",
      stdout: "1 1\n1 2\n1 3",
      inputs: ["1", "3"],
      explanation:
        "Follow the example in order. It reads 1, 3. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Use a bounded nested loop to visit pairs.",
      brief:
        "Read rows and columns, each from 1 to 3. Use two nested for loops to print every pair row column, one pair per line, using one-based numbers and row-first order. Write the program yourself, then run it with the practice sample below.",
      starter: "# Practice: Rows inside rows\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Use one loop for rows and another for the columns within each row.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Rows inside rows\n# Write your program below.\n",
        stdout: "1 1\n2 1\n3 1",
        inputs: ["3", "1"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["2", "2"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1\n1 2\n2 1\n2 2",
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
        inputs: ["1", "3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1\n1 2\n1 3",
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
        inputs: ["3", "1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 1\n2 1\n3 1",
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
      inputs: ["3", "1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1 1\n2 1\n3 1",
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
      inputs: ["1", "3"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1 1\n1 2\n1 3",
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
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
  {
    id: 56,
    key: "for-loops/times-table",
    slug: "times-table",
    title: "Checkpoint: a multiplication report",
    objective: "Combine a repeated table and a running total.",
    intro: [],
    what: "A report can include repeated detail rows followed by one summary. Calculate each multiple, print the row, and add that multiple to an accumulator. The final total is outside the loop so it is printed once after the table is complete.",
    task: "Read integer base and integer count from 1 to 6. Print base x index = product for indices 1..count, then Total: and the sum of products.",
    starter:
      "# Combine a repeated table and a running total.\n# Write your solution below.\n",
    criteria: [
      "Read integer base and integer count from 1 to 6. Print base x index = product for indices 1..count, then Total: and the sum of products.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A report can include repeated detail rows followed by one summary. Calculate each multiple, print the row, and add that multiple to an accumulator. The final total is outside the loop so it is printed once after the table is complete.",
      "Check this likely mistake: The report total adds the products, not their row numbers.",
    ],
    example: {
      code: 'base = int(input())\ncount = int(input())\ntotal = 0\nfor index in range(1, count + 1):\n    product = base * index\n    print(f"{base} x {index} = {product}")\n    total += product\nprint("Total:", total)',
      stdout: "2 x 1 = 2\nTotal: 2",
      inputs: ["2", "1"],
      explanation:
        "Follow the example in order. It reads 2, 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Combine a repeated table and a running total.",
      brief:
        "Read integer base and integer count from 1 to 6. Print base x index = product for indices 1..count, then Total: and the sum of products. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Checkpoint: a multiplication report\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Add each product to a total while building the table. Display the total after the loop.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Checkpoint: a multiplication report\n# Write your program below.\n",
        stdout: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\nTotal: 50",
        inputs: ["5", "4"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["4", "3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\nTotal: 24",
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
        inputs: ["2", "1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2 x 1 = 2\nTotal: 2",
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
        inputs: ["5", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\nTotal: 50",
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
      inputs: ["5", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\nTotal: 50",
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
      inputs: ["2", "1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "2 x 1 = 2\nTotal: 2",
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
        node: "For",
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
      "C_WHILE_LOOP",
      "C_NAME_AUG_ASSIGN",
      "C_FOR_LOOP",
      "C_RANGE_ONE_ARGUMENT",
      "C_RANGE_MULTI_ARGUMENT",
    ],
  },
];
