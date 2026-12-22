export default [
  {
    id: 41,
    key: "while-loops/counter",
    slug: "counter",
    title: "Count up with while",
    objective: "Repeat an action while advancing a counter.",
    intro: ["C_WHILE_LOOP", "C_NAME_AUG_ASSIGN"],
    what: "while checks its condition before every iteration. Initialise the counter before the loop and increase it inside the block. += 1 means add one to the existing value. When the condition becomes false, execution continues after the loop.",
    goal: "Count up from 1.",
    steps: [
      "Read the last number (a whole number).",
      "Use `while` to print every number from 1 up to it, one per line.",
    ],
    starter:
      "# Repeat an action while advancing a counter.\n# Write your solution below.\n",
    hints: [
      "Set an initial counter, choose an inclusive stopping condition, and update the counter inside the loop.",
      "A common mistake: The final value must be included.",
      "The key line looks like this: `count = count + 1`",
    ],
    example: {
      code: "limit = int(input())\nnumber = 1\nwhile number <= limit:\n    print(number)\n    number += 1",
      stdout: "1\n2",
      inputs: ["2"],
      explanation:
        "The condition is checked before each iteration. Starting at one prints 1, then the update makes two, which also prints. Updating to three makes the condition false and ends the loop.",
    },
    practice: {
      starter: "# Practice: Count up with while\n# Write your program below.\n",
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
    goal: "Count down to a launch.",
    steps: [
      "Read the starting number (a whole number).",
      "Print each number down to 1, one per line.",
      "Then print `Launch` once.",
    ],
    starter:
      "# Move a loop counter towards a lower boundary.\n# Write your solution below.\n",
    hints: [
      "Keep the launch message outside the loop so it appears once after the countdown.",
      "A common mistake: The countdown must include one.",
      "The key line looks like this: `count = count - 1`",
    ],
    example: {
      code: 'start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Launch")',
      stdout: "1\nLaunch",
      inputs: ["1"],
    },
    practice: {
      starter:
        "# Practice: Count down to launch\n# Write your program below.\n",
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
    goal: "Add up all the numbers from 1 to n.",
    steps: [
      "Read `n` (a whole number).",
      "Add 1, 2, 3 and so on, up to `n`, using a `while` loop.",
      "Print `Sum:` and the total.",
    ],
    starter:
      "# Keep an accumulator across loop iterations.\n# Write your solution below.\n",
    hints: [
      "Use separate names for the current number and the running sum.",
      "A common mistake: Replacing the total keeps only the latest number.",
      "The key line looks like this: `total = total + count`",
    ],
    example: {
      code: 'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total += number\n    number += 1\nprint("Sum:", total)',
      stdout: "Sum: 1",
      inputs: ["1"],
    },
    practice: {
      starter:
        "# Practice: Accumulate a running total\n# Write your program below.\n",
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
    goal: "Add numbers until a 0 appears.",
    steps: [
      "Keep reading whole numbers until you read `0`.",
      "Add up all the numbers before it.",
      "Print `Total:` and the sum.",
    ],
    starter:
      "# Read a sequence until a special end marker appears.\n# Write your solution below.\n",
    hints: [
      "Check for the sentinel before adding the value. Read the next value during each repetition.",
      "A common mistake: The task adds values, not the number of entries.",
      "The key line looks like this: `while number != 0:`",
    ],
    example: {
      code: 'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint("Total:", total)',
      stdout: "Total: 6",
      inputs: ["2", "-1", "5", "0"],
    },
    practice: {
      starter:
        "# Practice: Stop at a zero sentinel\n# Write your program below.\n",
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
    goal: "Keep asking until a number is in range.",
    steps: [
      "Keep reading whole numbers until one is from 1 to 5.",
      "Print `Accepted:` and that number.",
    ],
    starter:
      "# Repeat numeric input until it meets a range rule.\n# Write your solution below.\n",
    hints: [
      "Continue while either range boundary is violated. Keep the accepted value for the final output.",
      "A common mistake: No number can be below one and above five simultaneously.",
      "The key line looks like this: `while number < 1 or number > 5:`",
    ],
    example: {
      code: 'value = int(input())\nwhile value < 1 or value > 5:\n    value = int(input())\nprint("Accepted:", value)',
      stdout: "Accepted: 1",
      inputs: ["1"],
    },
    practice: {
      starter:
        "# Practice: Retry an out-of-range value\n# Write your program below.\n",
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
    goal: "Count how many doublings it takes to reach a target.",
    steps: [
      "Read the starting number, then the target (whole numbers).",
      "Keep doubling the number while it is below the target. Count each doubling.",
      "Print `Steps:` and the count, then `Value:` and the final number.",
    ],
    starter:
      "# Stop a calculation when it reaches a target.\n# Write your solution below.\n",
    hints: [
      "Track both the growing value and the number of doublings; the starting value may already meet the target.",
      "A common mistake: An exact target is already sufficient and must not be doubled again.",
      "The key line looks like this: `while value < target:`",
    ],
    example: {
      code: 'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value < target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
      stdout: "Steps: 2\nValue: 16",
      inputs: ["4", "16"],
    },
    practice: {
      starter:
        "# Practice: Count repeated growth steps\n# Write your program below.\n",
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
    goal: "Count the digits in a number.",
    steps: [
      "Read a whole number (0 or more).",
      "Keep dividing by 10 with `//` and count the steps. The number 0 has one digit.",
      "Print `Digits:` and the count.",
    ],
    starter:
      "# Use integer division to make progress towards zero.\n# Write your solution below.\n",
    hints: [
      "Removing a final decimal digit repeatedly can count digits. Handle zero as a one-digit number.",
      "A common mistake: Zero is still written with one digit.",
      "The key line looks like this: `number = number // 10`",
    ],
    example: {
      code: 'number = int(input())\ncount = 0\nif number == 0:\n    count = 1\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
      stdout: "Digits: 1",
      inputs: ["9"],
    },
    practice: {
      starter:
        "# Practice: Count digits by shrinking a number\n# Write your program below.\n",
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
    goal: "Count and average some measurements.",
    steps: [
      "Keep reading decimals until you read `-1`. Do not include the `-1`.",
      "Print `Count:` and how many there were.",
      "Print `Average:` with two decimals. Use 0 if there were none.",
    ],
    starter:
      "# Track both a count and a total until a sentinel.\n# Write your solution below.\n",
    hints: [
      "Track accepted count and total separately; the sentinel is not a measurement, and an empty session needs its own average.",
      "A common mistake: An average divides the sum by the number of measurements.",
      "The key line looks like this: `while reading != -1:`",
    ],
    example: {
      code: 'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total / count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
      stdout: "Count: 1\nAverage: 10.00",
      inputs: ["10", "-1"],
    },
    practice: {
      starter:
        "# Practice: Checkpoint: a measurement session\n# Write your program below.\n",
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
