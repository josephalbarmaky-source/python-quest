export default [
  {
    id: 11,
    key: "numeric-calculations/four-average",
    slug: "four-average",
    title: "An algorithm for an average",
    objective:
      "Read four floats and display their mean with two decimal places.",
    intro: [],
    what: "Describe the algorithm before coding: read four numbers, add them, divide by four, display the result. Comments begin with # and are ignored during execution. Separating a total from an average makes each step easy to inspect.",
    goal: "Find the average of four numbers.",
    steps: [
      "Read four decimals.",
      "Add them up and divide by 4.",
      "Print `Average:` and the result with two decimal places.",
    ],
    starter:
      "# Read four floats and display their mean with two decimal places.\n# Write your solution below.\n",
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
        "The four example inputs total 100. Dividing the complete sum by four gives 25, displayed as 25.00. The algorithm comments describe the same read-calculate-display sequence as the code.",
    },
    practice: {
      starter:
        "# Practice: An algorithm for an average\n# Write your program below.\n",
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
    what: "Mean = (a+b+c+d+e)/5. Variance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2)/5. Standard deviation = variance**0.5. Squaring removes the signs; the final square root restores the original units. This is population standard deviation.",
    goal: "Measure how spread out five numbers are (the standard deviation).",
    steps: [
      "Read five decimals and find their mean.",
      "Subtract the mean from each number and square it. The average of those squares is the variance.",
      "Take the square root with `variance ** 0.5`.",
      "Print `Standard deviation:` and the result with two decimals.",
    ],
    starter:
      "# Calculate the population standard deviation of five floats.\n# Write your solution below.\n",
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
        "The example values 1 through 5 have mean 3. Their squared deviations total 10, so population variance is 2. Raising that variance to 0.5 gives about 1.414, displayed as 1.41.",
    },
    practice: {
      starter:
        "# Practice: Spread around the mean\n# Write your program below.\n",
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
    what: "Distance = ((x2-x1)**2 + (y2-y1)**2)**0.5. Keep each subtraction inside parentheses before squaring. The x and y differences can be negative, but the squared sum is nonnegative. Read coordinates in the stated order so the points are not mixed.",
    goal: "Find the straight-line distance between two points.",
    steps: [
      "Read four decimals: `x1`, `y1`, `x2`, `y2`.",
      "Square both differences, add them, then take the square root with `** 0.5`.",
      "Print `Distance:` and the result with two decimals.",
    ],
    starter:
      "# Use coordinate differences and a square root to calculate distance.\n# Write your solution below.\n",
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
        "The example points (1,2) and (7,10) differ by 6 horizontally and 8 vertically. Their squared differences total 100, whose square root is 10.00.",
    },
    practice: {
      starter:
        "# Practice: Distance between two points\n# Write your program below.\n",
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
    what: "Percentage increase = ((final-initial)/initial)*100. The initial amount is the reference denominator. A negative answer represents a decrease; keep it rather than removing its sign. Initial inputs in this mission are nonzero, so the formula is defined.",
    goal: "Show how much a value grew, as a percentage.",
    steps: [
      "Read the starting amount, then the final amount (decimals).",
      "Use `(final - initial) / initial * 100`. A drop gives a negative answer.",
      "Print `Percentage increase:` and the result with two decimals and a `%`.",
    ],
    starter:
      "# Measure a change relative to its initial value.\n# Write your solution below.\n",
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
        "The example falls from 200 to 150. The difference is -50, and dividing by the original 200 gives -0.25. Multiplying by 100 displays a decrease of -25.00%.",
    },
    practice: {
      starter: "# Practice: Percentage increase\n# Write your program below.\n",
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
    what: "Use volume = pi * radius**2 * height, with pi = 3.14159 supplied as a variable. Radius is squared; height is multiplied once. The .3f format requests three digits after the decimal point. All measurements use the same length unit.",
    goal: "Find the volume of a cylinder.",
    steps: [
      "Read the radius, then the height (decimals).",
      "Use `3.14159 * radius ** 2 * height`.",
      "Print `Volume:` and the result with three decimals.",
    ],
    starter:
      "# Apply a radius-squared formula and display three decimal places.\n# Write your solution below.\n",
    hints: [
      "Distinguish the circular base area from the height when translating the volume formula.",
      "A common mistake: A squared radius differs from twice the radius.",
      "The key line looks like this: `volume = 3.14159 * radius ** 2 * height`",
    ],
    example: {
      code: '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
      stdout: "Volume: 113.097",
      inputs: ["3", "4"],
      explanation:
        "The example radius is 3 and height is 4. Squaring the radius gives 9; multiplying 3.14159 by 9 and 4 gives 113.09724, displayed as 113.097.",
    },
    practice: {
      starter:
        "# Practice: Volume of a cylinder\n# Write your program below.\n",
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
    what: "hours = minutes // 60 counts complete hours. remaining = minutes % 60 keeps the part left over. Together hours*60 + remaining reconstruct the original duration. The required wording stays hours and minutes even when a value is one; grammatical branching is not needed.",
    goal: "Turn a number of minutes into hours and minutes.",
    steps: [
      "Read the total minutes (a whole number).",
      "Use `// 60` for the full hours and `% 60` for the minutes left over.",
      "Print them like `2 hours and 15 minutes`.",
    ],
    starter:
      "# Split an integer duration into a quotient and a remainder.\n# Write your solution below.\n",
    hints: [
      "A complete hour uses 60 minutes. The leftover amount must be smaller than 60.",
      "A common mistake: The leftover minutes are the remainder, not another quotient.",
      'The key line looks like this: `print(f"{total // 60} hours and {total % 60} minutes")`',
    ],
    example: {
      code: '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
      stdout: "2 hours and 15 minutes",
      inputs: ["135"],
      explanation:
        "For 135 minutes, integer division by 60 gives two full hours. The remainder is 15. The final sentence combines both integer results without introducing a decision.",
    },
    practice: {
      starter:
        "# Practice: Hours and leftover minutes\n# Write your program below.\n",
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
    starter:
      "# Display a float in scientific notation to two decimal places.\n# Write your solution below.\n",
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
      starter:
        "# Practice: Small numbers in scientific notation\n# Write your program below.\n",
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
    title: "Multiply across magnitudes",
    objective: "Multiply two floats and show six scientific decimal places.",
    intro: [],
    what: "Python accepts inputs such as 1e20 and 3e15 as floats. Multiply the numeric values first, then format the product with .6e. Six digits follow the coefficient decimal point. Formatting each input before multiplying would turn the values into text.",
    goal: "Multiply two numbers and show the answer in scientific notation.",
    steps: [
      "Read two decimal numbers and multiply them.",
      "Print the answer in scientific notation with six decimals.",
    ],
    starter:
      "# Multiply two floats and show six scientific decimal places.\n# Write your solution below.\n",
    hints: [
      "First calculate a numeric product; then choose the scientific display format.",
      "A common mistake: Scientific notation changes display, not the multiplication operation.",
      'The key line looks like this: `print(f"{product:.6e}")`',
    ],
    example: {
      code: '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
      stdout: "8.000000e-18",
      inputs: ["2e-10", "4e-8"],
      explanation:
        "The example inputs 2e-10 and 4e-8 multiply to 8e-18. The .6e specification displays six digits after the coefficient decimal point: 8.000000e-18.",
    },
    practice: {
      starter:
        "# Practice: Multiply across magnitudes\n# Write your program below.\n",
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
