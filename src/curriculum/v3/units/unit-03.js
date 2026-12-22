export default [
  {
    id: 11,
    key: "numeric-calculations/four-average",
    slug: "four-average",
    title: "An algorithm for an average",
    objective:
      "Read four floats and display their mean with two decimal places.",
    intro: [],
    what: "Plan before you write code: read the numbers, add them, divide, print. A line that starts with `#` is a comment. Python skips it, so you can use it for your plan.",
    goal: "Find the average of four numbers.",
    steps: [
      "Read four decimals.",
      "Add them up and divide by 4.",
      "Print `Average:` and the result with two decimal places.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Track four separate readings, then calculate one mean after all four have been read.",
      "A common mistake: The count is four, even when some values are zero.",
      "The key line looks like this: `average = (a + b + c + d) / 4`",
    ],
    example: {
      code: '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 4\nprint(f"Average: {average:.2f}")',
      stdout: "Average: 25.00",
      inputs: ["10", "20", "30", "40"],
      explanation:
        "The four numbers add up to 100, and 100 divided by 4 is 25.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["1.5", "2.5", "3.5", "4.5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 3.00",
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
        inputs: ["10", "20", "30", "40"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 25.00",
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
        inputs: ["-2", "0", "2", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Average: 1.00",
          },
          {
            type: "inputsConsumed",
            count: 4,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["-2", "0", "2", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Average: 1.00",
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
      inputs: ["10", "20", "30", "40"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Average: 25.00",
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
        kind: "sourceFeature",
        feature: "comment",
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
      {
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 1",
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
    id: 12,
    key: "numeric-calculations/standard-deviation",
    slug: "standard-deviation",
    title: "Spread around the mean",
    objective: "Calculate the population standard deviation of five floats.",
    intro: [],
    what: "Standard deviation tells you how spread out numbers are. Find the mean, square each distance from the mean, average those squares, then take the square root with `** 0.5`.",
    goal: "Measure how spread out five numbers are (the standard deviation).",
    steps: [
      "Read five decimals and find their mean.",
      "Subtract the mean from each number and square it. The average of those squares is the variance.",
      "Take the square root with `variance ** 0.5`.",
      "Print `Standard deviation:` and the result with two decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Build three intermediate results: mean, population variance, and standard deviation. Reuse each result in the next calculation.",
      "A common mistake: The final operation is a square root, not another square.",
      "The key line looks like this: `variance = ((a - mean) ** 2 + (b - mean) ** 2 + (c - mean) ** 2 + (d - mean) ** 2 + (e - mean) ** 2) / 5`",
    ],
    example: {
      code: '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 0.5\nprint(f"Standard deviation: {spread:.2f}")',
      stdout: "Standard deviation: 1.41",
      inputs: ["1", "2", "3", "4", "5"],
      explanation:
        "The mean of 1 to 5 is 3. The squares add up to 10, their average is 2, and the square root of 2 is about 1.41.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["2", "4", "4", "4", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Standard deviation: 0.98",
          },
          {
            type: "inputsConsumed",
            count: 5,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["1", "2", "3", "4", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Standard deviation: 1.41",
          },
          {
            type: "inputsConsumed",
            count: 5,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["8", "8", "8", "8", "8"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Standard deviation: 0.00",
          },
          {
            type: "inputsConsumed",
            count: 5,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["2", "4", "4", "4", "5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Standard deviation: 0.98",
        },
        {
          type: "inputsConsumed",
          count: 5,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["1", "2", "3", "4", "5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Standard deviation: 1.41",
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
        node: "BinOp",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Pow",
      },
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 2",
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
    id: 13,
    key: "numeric-calculations/point-distance",
    slug: "point-distance",
    title: "Distance between two points",
    objective:
      "Use coordinate differences and a square root to calculate distance.",
    intro: [],
    what: "To find the distance between two points, subtract the x values and the y values, square both answers, add them, and take the square root with `** 0.5`.",
    goal: "Find the straight-line distance between two points.",
    steps: [
      "Read four decimals: `x1`, `y1`, `x2`, `y2`.",
      "Square both differences, add them, then take the square root with `** 0.5`.",
      "Print `Distance:` and the result with two decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Pair each x coordinate with the other x coordinate, and each y coordinate with the other y coordinate, before applying the distance formula.",
      "A common mistake: Distance uses coordinate differences, not their sums.",
      "The key line looks like this: `distance = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5`",
    ],
    example: {
      code: '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2-y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
      stdout: "Distance: 10.00",
      inputs: ["1", "2", "7", "10"],
      explanation:
        "The points are 6 apart across and 8 apart up. 36 plus 64 is 100, and the square root of 100 is 10.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["0", "0", "3", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Distance: 5.00",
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
        inputs: ["1", "2", "7", "10"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Distance: 10.00",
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
        inputs: ["-1", "-1", "-1", "-1"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Distance: 0.00",
          },
          {
            type: "inputsConsumed",
            count: 4,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["-1", "-1", "-1", "-1"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Distance: 0.00",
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
      inputs: ["1", "2", "7", "10"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Distance: 10.00",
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
        node: "BinOp",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Pow",
      },
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 3",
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
    id: 14,
    key: "numeric-calculations/percentage-change",
    slug: "percentage-change",
    title: "Percentage increase",
    objective: "Measure a change relative to its initial value.",
    intro: [],
    what: "Percentage change is the difference divided by the starting value, times 100. If the value went down, the answer is negative.",
    goal: "Show how much a value grew, as a percentage.",
    steps: [
      "Read the starting amount, then the final amount (decimals).",
      "Use `(final - initial) / initial * 100`. A drop gives a negative answer.",
      "Print `Percentage increase:` and the result with two decimals and a `%`.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Think about which amount represents the starting point when measuring a relative change.",
      "A common mistake: Percentage change is relative to the starting amount.",
      "The key line looks like this: `change = (final - initial) / initial * 100`",
    ],
    example: {
      code: '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / initial * 100\nprint(f"Percentage increase: {change:.2f}%")',
      stdout: "Percentage increase: -25.00%",
      inputs: ["200", "150"],
      explanation:
        "200 falls to 150, a difference of -50. Divided by 200 and times 100, that is -25%.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["80", "100"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Percentage increase: 25.00%",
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
        inputs: ["200", "150"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Percentage increase: -25.00%",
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
        inputs: ["12", "12"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Percentage increase: 0.00%",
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
      inputs: ["80", "100"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Percentage increase: 25.00%",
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
      inputs: ["200", "150"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Percentage increase: -25.00%",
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
        node: "BinOp",
        min: 1,
      },
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 4",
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
    id: 15,
    key: "numeric-calculations/cylinder",
    slug: "cylinder",
    title: "Volume of a cylinder",
    objective:
      "Apply a radius-squared formula and display three decimal places.",
    intro: [],
    what: "The volume of a cylinder is pi times the radius squared times the height. `radius ** 2` squares the radius, and `:.3f` shows three decimals.",
    goal: "Find the volume of a cylinder.",
    steps: [
      "Read the radius, then the height (decimals).",
      "Use `3.14159 * radius ** 2 * height`.",
      "Print `Volume:` and the result with three decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Distinguish the circular base area from the height when translating the volume formula.",
      "A common mistake: A squared radius differs from twice the radius.",
      "The key line looks like this: `volume = 3.14159 * radius ** 2 * height`",
    ],
    example: {
      code: '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
      stdout: "Volume: 113.097",
      inputs: ["3", "4"],
      explanation: "3 squared is 9. Pi times 9 times 4 is about 113.097.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["2", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Volume: 62.832",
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
        inputs: ["3", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Volume: 113.097",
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
        inputs: ["0.5", "2"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Volume: 1.571",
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
      inputs: ["0.5", "2"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Volume: 1.571",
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
      inputs: ["3", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Volume: 113.097",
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
        node: "BinOp",
        min: 1,
      },
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 5",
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
    id: 16,
    key: "numeric-calculations/minutes",
    slug: "minutes",
    title: "Hours and leftover minutes",
    objective: "Split an integer duration into a quotient and a remainder.",
    intro: [],
    what: "`//` counts the full hours and `%` gives the minutes left over.",
    goal: "Turn a number of minutes into hours and minutes.",
    steps: [
      "Read the total minutes (a whole number).",
      "Use `// 60` for the full hours and `% 60` for the minutes left over.",
      "Print them like `2 hours and 15 minutes`.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "A complete hour uses 60 minutes. The leftover amount must be smaller than 60.",
      "A common mistake: The leftover minutes are the remainder, not another quotient.",
      'The key line looks like this: `print(f"{total // 60} hours and {total % 60} minutes")`',
    ],
    example: {
      code: '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
      stdout: "2 hours and 15 minutes",
      inputs: ["135"],
      explanation: "135 minutes holds 2 full hours, with 15 minutes left over.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["70"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1 hours and 10 minutes",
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
        inputs: ["135"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "2 hours and 15 minutes",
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
            value: "0 hours and 59 minutes",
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
      inputs: ["59"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "0 hours and 59 minutes",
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
      inputs: ["135"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "2 hours and 15 minutes",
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
        operator: "FloorDiv",
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Mod",
      },
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 6",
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
    id: 17,
    key: "numeric-calculations/scientific",
    slug: "scientific",
    title: "Small numbers in scientific notation",
    objective: "Display a float in scientific notation to two decimal places.",
    intro: [],
    what: "Scientific notation is a short way to write very small or very large numbers. `:.2e` shows a number this way with two decimals.",
    goal: "Show a tiny number in scientific notation.",
    steps: [
      "Read one decimal number.",
      "Print it in scientific notation with two decimals, like `4.57e-06`.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Scientific notation changes how the number is displayed, not the number read from input.",
      "A common mistake: Fixed decimal formatting can hide very small magnitudes.",
      'The key line looks like this: `print(f"{number:.2e}")`',
    ],
    example: {
      code: '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2e}")',
      stdout: "1.23e-05",
      inputs: ["0.00001234"],
      explanation:
        "0.00001234 is 1.234 times ten to the power of -5, so it prints as `1.23e-05`.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["0.00000456789"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "4.57e-06",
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
        inputs: ["0.00001234"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "1.23e-05",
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
        inputs: ["987654"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "9.88e+05",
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
      inputs: ["987654"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "9.88e+05",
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
      inputs: ["0.00001234"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "1.23e-05",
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
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 7",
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
    id: 18,
    key: "numeric-calculations/scientific-product",
    slug: "scientific-product",
    title: "Multiply very big and small numbers",
    objective: "Multiply two floats and show six scientific decimal places.",
    intro: [],
    what: "You can type big numbers in a short form: `3e15` means 3 followed by 15 zeros. `:.6e` prints the answer in that form with six decimals.",
    goal: "Multiply two numbers and show the answer in scientific notation.",
    steps: [
      "Read two decimal numbers and multiply them.",
      "Print the answer in scientific notation with six decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "First calculate a numeric product; then choose the scientific display format.",
      "A common mistake: Scientific notation changes display, not the multiplication operation.",
      'The key line looks like this: `print(f"{product:.6e}")`',
    ],
    example: {
      code: '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
      stdout: "8.000000e-18",
      inputs: ["2e-10", "4e-8"],
      explanation: "2 times 4 is 8, and the powers -10 and -8 add up to -18.",
    },
    practice: {
      starter: "# Write your code here.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["1e20", "3e15"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "3.000000e+35",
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
        inputs: ["2e-10", "4e-8"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "8.000000e-18",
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
        inputs: ["-5e12", "2e3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "-1.000000e+16",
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
      inputs: ["-5e12", "2e3"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "-1.000000e+16",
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
      inputs: ["2e-10", "4e-8"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "8.000000e-18",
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
      {
        kind: "sourceFeature",
        feature: "comment",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
    ],
    lab: "Lab 4, task 8",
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
