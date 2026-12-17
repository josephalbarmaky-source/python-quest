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
    task: "Read four decimal numbers and calculate their arithmetic mean. Display Average: followed by the mean with exactly two decimal places. Include short comments describing your algorithm.",
    starter:
      "# Read four floats and display their mean with two decimal places.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read four decimal numbers and calculate their arithmetic mean. Display Average: followed by the mean with exactly two decimal places. Include short comments describing your algorithm.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Describe the algorithm before coding: read four numbers, add them, divide by four, display the result. Comments begin with # and are ignored during execution. Separating a total from an average makes each step easy to inspect.",
      "Check this likely mistake: The count is four, even when some values are zero.",
    ],
    example: {
      code: '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 4\nprint(f"Average: {average:.2f}")',
      stdout: "Average: 25.00",
      inputs: ["10", "20", "30", "40"],
      explanation:
        "The four example inputs total 100. Dividing the complete sum by four gives 25, displayed as 25.00. The algorithm comments describe the same read-calculate-display sequence as the code.",
    },
    practice: {
      objective:
        "Practice: Read four floats and display their mean with two decimal places.",
      brief:
        "Read four decimal numbers and calculate their arithmetic mean. Display Average: followed by the mean with exactly two decimal places. Include short comments describing your algorithm. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: An algorithm for an average\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 4 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Track four separate readings, then calculate one mean after all four have been read.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: An algorithm for an average\n# Write your program below.\n",
        stdout: "Average: 1.00",
        inputs: ["-2", "0", "2", "4"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read five decimal numbers and calculate their population standard deviation using the mean, variance and square-root formulas in Learn. Display Standard deviation: with two decimal places. Include short algorithm comments and use the arithmetic tools taught so far.",
    starter:
      "# Calculate the population standard deviation of five floats.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read five decimal numbers and calculate their population standard deviation using the mean, variance and square-root formulas in Learn. Display Standard deviation: with two decimal places. Include short algorithm comments and use the arithmetic tools taught so far.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Mean = (a+b+c+d+e)/5. Variance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2)/5. Standard deviation = variance**0.5. Squaring removes the signs; the final square root restores the original units. This is population standard deviation.",
      "Check this likely mistake: The final operation is a square root, not another square.",
    ],
    example: {
      code: '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 0.5\nprint(f"Standard deviation: {spread:.2f}")',
      stdout: "Standard deviation: 1.41",
      inputs: ["1", "2", "3", "4", "5"],
      explanation:
        "The example values 1 through 5 have mean 3. Their squared deviations total 10, so population variance is 2. Raising that variance to 0.5 gives about 1.414, displayed as 1.41.",
    },
    practice: {
      objective:
        "Practice: Calculate the population standard deviation of five floats.",
      brief:
        "Read five decimal numbers and calculate their population standard deviation using the mean, variance and square-root formulas in Learn. Display Standard deviation: with two decimal places. Include short algorithm comments and use the arithmetic tools taught so far. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Spread around the mean\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 5 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Build three intermediate results: mean, population variance, and standard deviation. Reuse each result in the next calculation.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Spread around the mean\n# Write your program below.\n",
        stdout: "Standard deviation: 0.98",
        inputs: ["2", "4", "4", "4", "5"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read the first point’s x and y coordinates, then the second point’s x and y coordinates, as decimal numbers. Calculate their distance using the formula in Learn. Display Distance: with two decimal places and include short algorithm comments.",
    starter:
      "# Use coordinate differences and a square root to calculate distance.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read the first point’s x and y coordinates, then the second point’s x and y coordinates, as decimal numbers. Calculate their distance using the formula in Learn. Display Distance: with two decimal places and include short algorithm comments.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Distance = ((x2-x1)**2 + (y2-y1)**2)**0.5. Keep each subtraction inside parentheses before squaring. The x and y differences can be negative, but the squared sum is nonnegative. Read coordinates in the stated order so the points are not mixed.",
      "Check this likely mistake: Distance uses coordinate differences, not their sums.",
    ],
    example: {
      code: '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2-y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
      stdout: "Distance: 10.00",
      inputs: ["1", "2", "7", "10"],
      explanation:
        "The example points (1,2) and (7,10) differ by 6 horizontally and 8 vertically. Their squared differences total 100, whose square root is 10.00.",
    },
    practice: {
      objective:
        "Practice: Use coordinate differences and a square root to calculate distance.",
      brief:
        "Read the first point’s x and y coordinates, then the second point’s x and y coordinates, as decimal numbers. Calculate their distance using the formula in Learn. Display Distance: with two decimal places and include short algorithm comments. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Distance between two points\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 4 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Pair each x coordinate with the other x coordinate, and each y coordinate with the other y coordinate, before applying the distance formula.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Distance between two points\n# Write your program below.\n",
        stdout: "Distance: 0.00",
        inputs: ["-1", "-1", "-1", "-1"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read an initial amount and a final amount as decimal numbers. Calculate the percentage change relative to the initial amount using the formula in Learn. Display Percentage increase: followed by two decimals and a percent sign. Include short algorithm comments.",
    starter:
      "# Measure a change relative to its initial value.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read an initial amount and a final amount as decimal numbers. Calculate the percentage change relative to the initial amount using the formula in Learn. Display Percentage increase: followed by two decimals and a percent sign. Include short algorithm comments.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Percentage increase = ((final-initial)/initial)*100. The initial amount is the reference denominator. A negative answer represents a decrease; keep it rather than removing its sign. Initial inputs in this mission are nonzero, so the formula is defined.",
      "Check this likely mistake: Percentage change is relative to the starting amount.",
    ],
    example: {
      code: '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / initial * 100\nprint(f"Percentage increase: {change:.2f}%")',
      stdout: "Percentage increase: -25.00%",
      inputs: ["200", "150"],
      explanation:
        "The example falls from 200 to 150. The difference is -50, and dividing by the original 200 gives -0.25. Multiplying by 100 displays a decrease of -25.00%.",
    },
    practice: {
      objective: "Practice: Measure a change relative to its initial value.",
      brief:
        "Read an initial amount and a final amount as decimal numbers. Calculate the percentage change relative to the initial amount using the formula in Learn. Display Percentage increase: followed by two decimals and a percent sign. Include short algorithm comments. Write the program yourself, then run it with the practice sample below.",
      starter: "# Practice: Percentage increase\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Think about which amount represents the starting point when measuring a relative change.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Percentage increase\n# Write your program below.\n",
        stdout: "Percentage increase: 25.00%",
        inputs: ["80", "100"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read a positive radius and height as decimal numbers. Use 3.14159 for pi and the cylinder formula in Learn to find the volume. Display Volume: with exactly three decimal places. Include short algorithm comments.",
    starter:
      "# Apply a radius-squared formula and display three decimal places.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read a positive radius and height as decimal numbers. Use 3.14159 for pi and the cylinder formula in Learn to find the volume. Display Volume: with exactly three decimal places. Include short algorithm comments.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Use volume = pi * radius**2 * height, with pi = 3.14159 supplied as a variable. Radius is squared; height is multiplied once. The .3f format requests three digits after the decimal point. All measurements use the same length unit.",
      "Check this likely mistake: A squared radius differs from twice the radius.",
    ],
    example: {
      code: '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
      stdout: "Volume: 113.097",
      inputs: ["3", "4"],
      explanation:
        "The example radius is 3 and height is 4. Squaring the radius gives 9; multiplying 3.14159 by 9 and 4 gives 113.09724, displayed as 113.097.",
    },
    practice: {
      objective:
        "Practice: Apply a radius-squared formula and display three decimal places.",
      brief:
        "Read a positive radius and height as decimal numbers. Use 3.14159 for pi and the cylinder formula in Learn to find the volume. Display Volume: with exactly three decimal places. Include short algorithm comments. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Volume of a cylinder\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Distinguish the circular base area from the height when translating the volume formula.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Volume of a cylinder\n# Write your program below.\n",
        stdout: "Volume: 1.571",
        inputs: ["0.5", "2"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read a nonnegative whole number of minutes. Find the number of complete hours and the minutes left over. Display them as X hours and Y minutes. Include short algorithm comments and use the quotient and remainder tools from Learn.",
    starter:
      "# Split an integer duration into a quotient and a remainder.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read a nonnegative whole number of minutes. Find the number of complete hours and the minutes left over. Display them as X hours and Y minutes. Include short algorithm comments and use the quotient and remainder tools from Learn.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "hours = minutes // 60 counts complete hours. remaining = minutes % 60 keeps the part left over. Together hours*60 + remaining reconstruct the original duration. The required wording stays hours and minutes even when a value is one; grammatical branching is not needed.",
      "Check this likely mistake: The leftover minutes are the remainder, not another quotient.",
    ],
    example: {
      code: '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
      stdout: "2 hours and 15 minutes",
      inputs: ["135"],
      explanation:
        "For 135 minutes, integer division by 60 gives two full hours. The remainder is 15. The final sentence combines both integer results without introducing a decision.",
    },
    practice: {
      objective:
        "Practice: Split an integer duration into a quotient and a remainder.",
      brief:
        "Read a nonnegative whole number of minutes. Find the number of complete hours and the minutes left over. Display them as X hours and Y minutes. Include short algorithm comments and use the quotient and remainder tools from Learn. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Hours and leftover minutes\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "A complete hour uses 60 minutes. The leftover amount must be smaller than 60.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Hours and leftover minutes\n# Write your program below.\n",
        stdout: "0 hours and 59 minutes",
        inputs: ["59"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    what: "Scientific notation represents a number as a coefficient times a power of ten. Python writes that power after e. The format .2e keeps two digits after the coefficient decimal point: a tiny magnitude remains visible instead of rounding to 0.00.",
    task: "Read one decimal number. Display it in scientific notation with two digits after the coefficient’s decimal point and no label. For example, 0.00000456789 displays as 4.57e-06. Include short algorithm comments.",
    starter:
      "# Display a float in scientific notation to two decimal places.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read one decimal number. Display it in scientific notation with two digits after the coefficient’s decimal point and no label. For example, 0.00000456789 displays as 4.57e-06. Include short algorithm comments.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Scientific notation represents a number as a coefficient times a power of ten. Python writes that power after e. The format .2e keeps two digits after the coefficient decimal point: a tiny magnitude remains visible instead of rounding to 0.00.",
      "Check this likely mistake: Fixed decimal formatting can hide very small magnitudes.",
    ],
    example: {
      code: '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2e}")',
      stdout: "1.23e-05",
      inputs: ["0.00001234"],
      explanation:
        "The example input 0.00001234 is 1.234 times ten to the power -5. Formatting with .2e rounds the coefficient to 1.23 and displays the exponent as e-05.",
    },
    practice: {
      objective:
        "Practice: Display a float in scientific notation to two decimal places.",
      brief:
        "Read one decimal number. Display it in scientific notation with two digits after the coefficient’s decimal point and no label. For example, 0.00000456789 displays as 4.57e-06. Include short algorithm comments. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Small numbers in scientific notation\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Scientific notation changes how the number is displayed, not the number read from input.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Small numbers in scientific notation\n# Write your program below.\n",
        stdout: "9.88e+05",
        inputs: ["987654"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Read two decimal numbers and calculate their product. Display the product in scientific notation with six digits after the coefficient’s decimal point and no label. Preserve its sign and support very large and very small values. Include short algorithm comments.",
    starter:
      "# Multiply two floats and show six scientific decimal places.\n# Write your solution below.\n",
    criteria: [
      "Begin with short # algorithm comments describing input, calculation, and display.",
      "Read two decimal numbers and calculate their product. Display the product in scientific notation with six digits after the coefficient’s decimal point and no label. Preserve its sign and support very large and very small values. Include short algorithm comments.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Python accepts inputs such as 1e20 and 3e15 as floats. Multiply the numeric values first, then format the product with .6e. Six digits follow the coefficient decimal point. Formatting each input before multiplying would turn the values into text.",
      "Check this likely mistake: Scientific notation changes display, not the multiplication operation.",
    ],
    example: {
      code: '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
      stdout: "8.000000e-18",
      inputs: ["2e-10", "4e-8"],
      explanation:
        "The example inputs 2e-10 and 4e-8 multiply to 8e-18. The .6e specification displays six digits after the coefficient decimal point: 8.000000e-18.",
    },
    practice: {
      objective:
        "Practice: Multiply two floats and show six scientific decimal places.",
      brief:
        "Read two decimal numbers and calculate their product. Display the product in scientific notation with six digits after the coefficient’s decimal point and no label. Preserve its sign and support very large and very small values. Include short algorithm comments. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Multiply across magnitudes\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "First calculate a numeric product; then choose the scientific display format.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Multiply across magnitudes\n# Write your program below.\n",
        stdout: "-1.000000e+16",
        inputs: ["-5e12", "2e3"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
