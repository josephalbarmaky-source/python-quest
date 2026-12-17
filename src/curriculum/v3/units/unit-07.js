export default [
  {
    id: 41,
    key: "while-loops/counter",
    slug: "counter",
    title: "Count up with while",
    objective: "Repeat an action while advancing a counter.",
    intro: ["C_WHILE_LOOP", "C_NAME_AUG_ASSIGN"],
    what: "while checks its condition before every iteration. Initialise the counter before the loop and increase it inside the block. += 1 means add one to the existing value. When the condition becomes false, execution continues after the loop.",
    task: "Read integer limit from 1 to 6. Print integers from 1 through limit, each on its own line, using while.",
    starter:
      "# Repeat an action while advancing a counter.\n# Write your solution below.\n",
    criteria: [
      "Read integer limit from 1 to 6. Print integers from 1 through limit, each on its own line, using while.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "while checks its condition before every iteration. Initialise the counter before the loop and increase it inside the block. += 1 means add one to the existing value. When the condition becomes false, execution continues after the loop.",
      "Check this likely mistake: The final value must be included.",
    ],
    example: {
      code: "limit = int(input())\nnumber = 1\nwhile number <= limit:\n    print(number)\n    number += 1",
      stdout: "1\n2",
      inputs: ["2"],
      explanation:
        "The condition is checked before each iteration. Starting at one prints 1, then the update makes two, which also prints. Updating to three makes the condition false and ends the loop.",
    },
    practice: {
      objective: "Practice: Repeat an action while advancing a counter.",
      brief:
        "Read integer limit from 1 to 6. Print integers from 1 through limit, each on its own line, using while. Write the program yourself, then run it with the practice sample below.",
      starter: "# Practice: Count up with while\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Set an initial counter, choose an inclusive stopping condition, and update the counter inside the loop.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Count up with while\n# Write your program below.\n",
        stdout: "1\n2\n3\n4\n5",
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
            value: "1\n2\n3",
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
            value: "1",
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
            value: "1\n2\n3\n4\n5",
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
          value: "1\n2\n3\n4\n5",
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
          value: "1\n2",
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
        node: "While",
        min: 1,
      },
    ],
    require: [
      {
        kind: "node",
        node: "While",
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
    ],
  },
  {
    id: 42,
    key: "while-loops/countdown",
    slug: "countdown",
    title: "Count down to launch",
    objective: "Move a loop counter towards a lower boundary.",
    intro: [],
    what: "A decreasing loop still needs an update on every iteration. Subtract one after printing the current count. The message after the loop executes once, after the count reaches zero; keeping it outside prevents repeated launch messages.",
    task: 'Read integer start from 1 to 6. Print start down to 1, then print "Launch" once.',
    starter:
      "# Move a loop counter towards a lower boundary.\n# Write your solution below.\n",
    criteria: [
      'Read integer start from 1 to 6. Print start down to 1, then print "Launch" once.',
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A decreasing loop still needs an update on every iteration. Subtract one after printing the current count. The message after the loop executes once, after the count reaches zero; keeping it outside prevents repeated launch messages.",
      "Check this likely mistake: The countdown must include one.",
    ],
    example: {
      code: 'start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Launch")',
      stdout: "1\nLaunch",
      inputs: ["1"],
      explanation:
        "Follow the example in order. It reads 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Move a loop counter towards a lower boundary.",
      brief:
        'Read integer start from 1 to 6. Print start down to 1, then print "Launch" once. Write the program yourself, then run it with the practice sample below.',
      starter:
        "# Practice: Count down to launch\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Keep the launch message outside the loop so it appears once after the countdown.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Count down to launch\n# Write your program below.\n",
        stdout: "5\n4\n3\n2\n1\nLaunch",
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
            value: "3\n2\n1\nLaunch",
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
            value: "1\nLaunch",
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
            value: "5\n4\n3\n2\n1\nLaunch",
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
          value: "5\n4\n3\n2\n1\nLaunch",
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
          value: "1\nLaunch",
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
        node: "While",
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
    ],
  },
  {
    id: 43,
    key: "while-loops/running-total",
    slug: "running-total",
    title: "Accumulate a running total",
    objective: "Keep an accumulator across loop iterations.",
    intro: [],
    what: "An accumulator starts at an identity value, usually zero for addition. Add each newly visited number to it. Initialise total outside the loop; placing total=0 inside would discard earlier contributions. Print the accumulated result after the loop.",
    task: "Read integer n from 1 to 10. Use while to add every integer from 1 through n. Print Sum: and the integer total.",
    starter:
      "# Keep an accumulator across loop iterations.\n# Write your solution below.\n",
    criteria: [
      "Read integer n from 1 to 10. Use while to add every integer from 1 through n. Print Sum: and the integer total.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "An accumulator starts at an identity value, usually zero for addition. Add each newly visited number to it. Initialise total outside the loop; placing total=0 inside would discard earlier contributions. Print the accumulated result after the loop.",
      "Check this likely mistake: Replacing the total keeps only the latest number.",
    ],
    example: {
      code: 'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total += number\n    number += 1\nprint("Sum:", total)',
      stdout: "Sum: 1",
      inputs: ["1"],
      explanation:
        "Follow the example in order. It reads 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Keep an accumulator across loop iterations.",
      brief:
        "Read integer n from 1 to 10. Use while to add every integer from 1 through n. Print Sum: and the integer total. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Accumulate a running total\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Use separate names for the current number and the running sum.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Accumulate a running total\n# Write your program below.\n",
        stdout: "Sum: 21",
        inputs: ["6"],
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
            value: "Sum: 10",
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
            value: "Sum: 1",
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
        inputs: ["6"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Sum: 21",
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
      inputs: ["6"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Sum: 21",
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
          value: "Sum: 1",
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
        node: "While",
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
    ],
  },
  {
    id: 44,
    key: "while-loops/sentinel",
    slug: "sentinel",
    title: "Stop at a zero sentinel",
    objective: "Read a sequence until a special end marker appears.",
    intro: [],
    what: "A sentinel signals the end of data and is not part of the result. Read the first value before the loop, process it while it is not the sentinel, then read the next value at the end of the loop. This pattern avoids a break statement.",
    task: "Read integers until 0. Add the nonzero values and print Total: with their sum. The supplied sequence always ends with 0 and has at most 6 values.",
    starter:
      "# Read a sequence until a special end marker appears.\n# Write your solution below.\n",
    criteria: [
      "Read integers until 0. Add the nonzero values and print Total: with their sum. The supplied sequence always ends with 0 and has at most 6 values.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A sentinel signals the end of data and is not part of the result. Read the first value before the loop, process it while it is not the sentinel, then read the next value at the end of the loop. This pattern avoids a break statement.",
      "Check this likely mistake: The task adds values, not the number of entries.",
    ],
    example: {
      code: 'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint("Total:", total)',
      stdout: "Total: 6",
      inputs: ["2", "-1", "5", "0"],
      explanation:
        "Follow the example in order. It reads 2, -1, 5, 0. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Read a sequence until a special end marker appears.",
      brief:
        "Read integers until 0. Add the nonzero values and print Total: with their sum. The supplied sequence always ends with 0 and has at most 6 values. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Stop at a zero sentinel\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Check for the sentinel before adding the value. Read the next value during each repetition.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Stop at a zero sentinel\n# Write your program below.\n",
        stdout: "Total: 11",
        inputs: ["4", "7", "0"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["4", "7", "0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Total: 11",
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
        inputs: ["2", "-1", "5", "0"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Total: 6",
          },
          {
            type: "inputsConsumed",
            count: 4,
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
            value: "Total: 0",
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
      inputs: ["4", "7", "0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Total: 11",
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
      inputs: ["2", "-1", "5", "0"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Total: 6",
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
        node: "While",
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
    ],
  },
  {
    id: 45,
    key: "while-loops/retry",
    slug: "retry",
    title: "Retry an out-of-range value",
    objective: "Repeat numeric input until it meets a range rule.",
    intro: [],
    what: "The first attempt can be valid or invalid. Read once, then repeat only while the value is outside the allowed range. The expression value<1 or value>5 describes either invalid side. Keep the final accepted value available after the loop.",
    task: "Read integers until one is between 1 and 5 inclusive. Print Accepted: and that value. Inputs contain a valid value within six attempts.",
    starter:
      "# Repeat numeric input until it meets a range rule.\n# Write your solution below.\n",
    criteria: [
      "Read integers until one is between 1 and 5 inclusive. Print Accepted: and that value. Inputs contain a valid value within six attempts.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "The first attempt can be valid or invalid. Read once, then repeat only while the value is outside the allowed range. The expression value<1 or value>5 describes either invalid side. Keep the final accepted value available after the loop.",
      "Check this likely mistake: No number can be below one and above five simultaneously.",
    ],
    example: {
      code: 'value = int(input())\nwhile value < 1 or value > 5:\n    value = int(input())\nprint("Accepted:", value)',
      stdout: "Accepted: 1",
      inputs: ["1"],
      explanation:
        "Follow the example in order. It reads 1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Repeat numeric input until it meets a range rule.",
      brief:
        "Read integers until one is between 1 and 5 inclusive. Print Accepted: and that value. Inputs contain a valid value within six attempts. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Retry an out-of-range value\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Continue while either range boundary is violated. Keep the accepted value for the final output.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Retry an out-of-range value\n# Write your program below.\n",
        stdout: "Accepted: 5",
        inputs: ["6", "5"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["0", "8", "3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Accepted: 3",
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
        inputs: ["1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Accepted: 1",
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
        inputs: ["6", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Accepted: 5",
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
      inputs: ["6", "5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Accepted: 5",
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
      inputs: ["1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Accepted: 1",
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
        node: "While",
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
    ],
  },
  {
    id: 46,
    key: "while-loops/growth",
    slug: "growth",
    title: "Count repeated growth steps",
    objective: "Stop a calculation when it reaches a target.",
    intro: [],
    what: "A loop can change a value without reading new input. Track the number of changes separately from the growing value. Check the target before each update so an already-sufficient starting value needs zero steps.",
    task: "Read positive integer start and target. Repeatedly double start until it is at least target. Print Steps: followed by the number of doublings, then Value: followed by the final value.",
    starter:
      "# Stop a calculation when it reaches a target.\n# Write your solution below.\n",
    criteria: [
      "Read positive integer start and target. Repeatedly double start until it is at least target. Print Steps: followed by the number of doublings, then Value: followed by the final value.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A loop can change a value without reading new input. Track the number of changes separately from the growing value. Check the target before each update so an already-sufficient starting value needs zero steps.",
      "Check this likely mistake: An exact target is already sufficient and must not be doubled again.",
    ],
    example: {
      code: 'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value < target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
      stdout: "Steps: 2\nValue: 16",
      inputs: ["4", "16"],
      explanation:
        "Follow the example in order. It reads 4, 16. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Stop a calculation when it reaches a target.",
      brief:
        "Read positive integer start and target. Repeatedly double start until it is at least target. Print Steps: followed by the number of doublings, then Value: followed by the final value. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Count repeated growth steps\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Track both the growing value and the number of doublings; the starting value may already meet the target.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Count repeated growth steps\n# Write your program below.\n",
        stdout: "Steps: 2\nValue: 16",
        inputs: ["4", "16"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3", "20"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Steps: 3\nValue: 24",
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
        inputs: ["4", "16"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Steps: 2\nValue: 16",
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
        inputs: ["10", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Steps: 0\nValue: 10",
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
      inputs: ["4", "16"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Steps: 2\nValue: 16",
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
      inputs: ["4", "16"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Steps: 2\nValue: 16",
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
        node: "While",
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
    ],
  },
  {
    id: 47,
    key: "while-loops/digit-count",
    slug: "digit-count",
    title: "Count digits by shrinking a number",
    objective: "Use integer division to make progress towards zero.",
    intro: [],
    what: "Dividing a positive integer by ten with // removes its final decimal digit. Count how many removals are needed to reach zero. Treat the input zero separately because it has one digit even though the loop would otherwise run zero times.",
    task: "Read a nonnegative integer. Count its decimal digits using while and //10. Print Digits: and the count; zero has one digit.",
    starter:
      "# Use integer division to make progress towards zero.\n# Write your solution below.\n",
    criteria: [
      "Read a nonnegative integer. Count its decimal digits using while and //10. Print Digits: and the count; zero has one digit.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Dividing a positive integer by ten with // removes its final decimal digit. Count how many removals are needed to reach zero. Treat the input zero separately because it has one digit even though the loop would otherwise run zero times.",
      "Check this likely mistake: Zero is still written with one digit.",
    ],
    example: {
      code: 'number = int(input())\ncount = 0\nif number == 0:\n    count = 1\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
      stdout: "Digits: 1",
      inputs: ["9"],
      explanation:
        "Follow the example in order. It reads 9. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Use integer division to make progress towards zero.",
      brief:
        "Read a nonnegative integer. Count its decimal digits using while and //10. Print Digits: and the count; zero has one digit. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Count digits by shrinking a number\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Removing a final decimal digit repeatedly can count digits. Handle zero as a one-digit number.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Count digits by shrinking a number\n# Write your program below.\n",
        stdout: "Digits: 1",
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
        inputs: ["5072"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Digits: 4",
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
        inputs: ["9"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Digits: 1",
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
            value: "Digits: 1",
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
          value: "Digits: 1",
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
      inputs: ["9"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Digits: 1",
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
        node: "While",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "FloorDiv",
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
    ],
  },
  {
    id: 48,
    key: "while-loops/session-summary",
    slug: "session-summary",
    title: "Checkpoint: a measurement session",
    objective: "Track both a count and a total until a sentinel.",
    intro: [],
    what: "A session summary needs two accumulators: one counts accepted measurements, the other adds them. Update both inside the same loop. After termination, guard the average when there were no measurements. The sentinel is a negative one and does not contribute.",
    task: "Read nonnegative float measurements until -1. Print Count: as an integer and Average: with two decimals; use average 0.00 for an empty session. At most six readings precede the sentinel.",
    starter:
      "# Track both a count and a total until a sentinel.\n# Write your solution below.\n",
    criteria: [
      "Read nonnegative float measurements until -1. Print Count: as an integer and Average: with two decimals; use average 0.00 for an empty session. At most six readings precede the sentinel.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A session summary needs two accumulators: one counts accepted measurements, the other adds them. Update both inside the same loop. After termination, guard the average when there were no measurements. The sentinel is a negative one and does not contribute.",
      "Check this likely mistake: An average divides the sum by the number of measurements.",
    ],
    example: {
      code: 'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total / count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
      stdout: "Count: 1\nAverage: 10.00",
      inputs: ["10", "-1"],
      explanation:
        "Follow the example in order. It reads 10, -1. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Track both a count and a total until a sentinel.",
      brief:
        "Read nonnegative float measurements until -1. Print Count: as an integer and Average: with two decimals; use average 0.00 for an empty session. At most six readings precede the sentinel. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Checkpoint: a measurement session\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 4 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Track accepted count and total separately; the sentinel is not a measurement, and an empty session needs its own average.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Checkpoint: a measurement session\n# Write your program below.\n",
        stdout: "Count: 3\nAverage: 4.00",
        inputs: ["2", "4", "6", "-1"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["2", "4", "6", "-1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Count: 3\nAverage: 4.00",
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
        inputs: ["10", "-1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Count: 1\nAverage: 10.00",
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
        inputs: ["-1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Count: 0\nAverage: 0.00",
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
      inputs: ["2", "4", "6", "-1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Count: 3\nAverage: 4.00",
        },
        {
          type: "inputsConsumed",
          count: 4,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["10", "-1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Count: 1\nAverage: 10.00",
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
        node: "While",
        min: 1,
      },
      {
        kind: "node",
        node: "If",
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
    ],
  },
];
