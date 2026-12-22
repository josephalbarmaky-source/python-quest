export default [
  {
    id: 6,
    key: "expressions/identifiers",
    slug: "identifiers",
    title: "Names Python can read",
    objective: "Recognise valid identifiers and use them in assignments.",
    intro: [],
    what: "A variable name can use letters, digits and underscores. It cannot start with a digit, and it cannot contain a space or signs like `&` and `@`.",
    goal: "Two of these six names work as Python variables. Find them and use them.",
    steps: [
      "Look at: `_salesman1`, `room&Board`, `fOrM_1040`, `1040B`, `@variable`, `INCOME 2008`.",
      "Store `12` in the first valid name and `40` in the second, then print their sum.",
      "Print the four invalid names as text, one per line, in the order above.",
    ],
    starter:
      "# Recognise valid identifiers and use them in assignments.\n# Write your solution below.\n",
    hints: [
      "Check the first character and every later character of each candidate name. Invalid names can still be displayed as text.",
      "A common mistake: A mixed-case name beginning with a letter is valid; a leading digit is not.",
      'The key line looks like this: `print("room&Board")`',
    ],
    example: {
      code: '_guide1 = 8\nmap_2026 = 20\nprint(_guide1 + map_2026)\nprint("trail&camp")\nprint("1020B")\nprint("@place")\nprint("CAMP NAME")',
      stdout: "28\ntrail&camp\n1020B\n@place\nCAMP NAME",
      inputs: [],
      explanation:
        "`_guide1` and `map_2026` follow the rules. The other four do not, so they are printed as text in quotes.",
    },
    practice: {
      goal: "Two of these six names work as Python variables. Find them and use them.",
      steps: [
        "Look at: `_guide1`, `trail&camp`, `map_2026`, `1020B`, `@place`, `CAMP NAME`.",
        "Store `6` in the first valid name and `20` in the second, then print their sum.",
        "Print the four invalid names as text, one per line, in the order above.",
      ],
      starter:
        "# Practice: Names Python can read\n# Write your program below.\n",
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
            value: "52\nroom&Board\n1040B\n@variable\nINCOME 2008",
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
          value: "26\ntrail&camp\n1020B\n@place\nCAMP NAME",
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
          value: "28\ntrail&camp\n1020B\n@place\nCAMP NAME",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "assignment",
        target: "_guide1",
        min: 1,
      },
      {
        kind: "assignment",
        target: "map_2026",
        min: 1,
      },
      {
        kind: "operator",
        node: "BinOp",
        operator: "Add",
      },
    ],
    require: [
      {
        kind: "assignment",
        target: "_salesman1",
        min: 1,
      },
      {
        kind: "assignment",
        target: "fOrM_1040",
        min: 1,
      },
    ],
    lab: "Lab 3, task 1",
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
    id: 7,
    key: "expressions/five-grades",
    slug: "five-grades",
    title: "Average five grades",
    objective:
      "Store five separate grades and calculate their arithmetic mean.",
    intro: [],
    what: "The mean is the total divided by the number of values: mean = (g1 + g2 + g3 + g4 + g5) / 5. Parentheses ensure the entire sum is divided. Five separate variables preserve the lab workload before lists are introduced. Print the result using .2f.",
    goal: "Find the average of five grades.",
    steps: [
      "Store `85`, `90`, `78`, `92` and `88` in five variables.",
      "Add them up and divide by 5.",
      "Print `Average:` and the result with two decimal places.",
    ],
    starter:
      "# Store five separate grades and calculate their arithmetic mean.\n# Write your solution below.\n",
    hints: [
      "Keep five named values, form their total, and account for all five grades when finding the mean.",
      "A common mistake: Five grades require a denominator of five.",
      "The key line looks like this: `average = (a + b + c + d + e) / 5`",
    ],
    example: {
      code: 'g1 = 60\ng2 = 75\ng3 = 80\ng4 = 65\ng5 = 70\naverage = (g1 + g2 + g3 + g4 + g5) / 5\nprint(f"Average: {average:.2f}")',
      stdout: "Average: 70.00",
      inputs: [],
      explanation:
        "The five example grades sum to 350. Parentheses make the complete sum the numerator, and division by five gives 70. The output format preserves both trailing zeros.",
    },
    practice: {
      goal: "Find the average of five grades.",
      steps: [
        "Store `90`, `75`, `80`, `65` and `70` in five variables.",
        "Add them up and divide by 5.",
        "Print `Average:` and the result with two decimal places.",
      ],
      starter: "# Practice: Average five grades\n# Write your program below.\n",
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
            value: "Average: 86.60",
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
          value: "Average: 76.00",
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
          value: "Average: 70.00",
        },
      ],
    },
    practiceRequire: [
      {
        kind: "node",
        node: "Assign",
        min: 5,
      },
      {
        kind: "node",
        node: "BinOp",
        min: 1,
      },
    ],
    require: [
      {
        kind: "operator",
        node: "BinOp",
        operator: "Div",
      },
      {
        kind: "node",
        node: "Assign",
        min: 5,
      },
    ],
    lab: "Lab 3, task 2",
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
    id: 8,
    key: "expressions/temperature",
    slug: "temperature",
    title: "Fahrenheit to Celsius",
    objective: "Translate a grouped conversion formula into Python.",
    intro: [],
    what: "Use C = (F - 32) * 5 / 9. Subtract 32 before multiplying by 5; parentheses make that order explicit. Input may contain decimals. Display Celsius to one decimal place. The physical formula is provided so this mission tests translation and formatting.",
    goal: "Convert a temperature from Fahrenheit to Celsius.",
    steps: [
      "Read the Fahrenheit temperature (a decimal).",
      "Use the formula `(f - 32) * 5 / 9`.",
      "Print `Celsius:` and the result with one decimal place.",
    ],
    starter:
      "# Translate a grouped conversion formula into Python.\n# Write your solution below.\n",
    hints: [
      "Translate the conversion formula in stages; the subtraction must happen before scaling.",
      "A common mistake: Without grouping, multiplication occurs before subtraction.",
      "The key line looks like this: `celsius = (f - 32) * 5 / 9`",
    ],
    example: {
      code: 'fahrenheit = float(input())\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
      stdout: "Celsius: 10.0",
      inputs: ["50"],
      explanation:
        "The example starts at 50 Fahrenheit. Subtracting 32 gives 18, multiplying by five gives 90, and dividing by nine gives 10.0 Celsius.",
    },
    practice: {
      starter:
        "# Practice: Fahrenheit to Celsius\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["98.6"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Celsius: 37.0",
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
        inputs: ["50"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Celsius: 10.0",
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
        inputs: ["32"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Celsius: 0.0",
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
      inputs: ["32"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Celsius: 0.0",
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
      inputs: ["50"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Celsius: 10.0",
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
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: "Lab 3, task 3",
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
    id: 9,
    key: "expressions/body-composition",
    slug: "body-composition",
    title: "Four linked measurements",
    objective:
      "Calculate four percentages and indices from supplied measurements.",
    intro: [],
    what: "A percentage is `part / whole * 100`. BFMI divides the fat by the height in metres squared, so first turn centimetres into metres.",
    goal: "Turn body measurements into three percentages and one index.",
    steps: [
      "Store weight `70.5`, fat `15.2`, lean `55.3` and water `40.8`. Read the height in centimetres.",
      "Percentages are `part / weight * 100`. BFMI is `fat / metres ** 2`, where metres is `height / 100`.",
      "Print `Fat:`, `Muscle:` (from lean), `BFMI:` and `Water:` with two decimals. Add `%` to all except BFMI.",
    ],
    starter:
      "# Calculate four percentages and indices from supplied measurements.\n# Write your solution below.\n",
    hints: [
      "Convert the height to metres before calculating BFMI. Each percentage compares a component mass with total body weight.",
      "A common mistake: The BFMI denominator uses metres, not centimetres.",
      "The key line looks like this: `bfmi = fat / (height / 100) ** 2`",
    ],
    example: {
      code: 'weight = 80.0\nfat = 16.0\nlean = 60.0\nwater = 48.0\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_m ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
      stdout: "Fat: 20.00%\nMuscle: 75.00%\nBFMI: 6.25\nWater: 60.00%",
      inputs: ["160"],
      explanation:
        "160 cm becomes 1.6 metres. Each percentage uses the weight of 80 kg, and BFMI is 16 divided by 1.6 squared, which is 6.25.",
    },
    practice: {
      goal: "Turn body measurements into three percentages and one index.",
      steps: [
        "Store weight `80.0`, fat `16.0`, lean `60.0` and water `48.0`. Read the height in centimetres.",
        "Percentages are `part / weight * 100`. BFMI is `fat / metres ** 2`, where metres is `height / 100`.",
        "Print `Fat:`, `Muscle:` (from lean), `BFMI:` and `Water:` with two decimals. Add `%` to all except BFMI.",
      ],
      starter:
        "# Practice: Four linked measurements\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["175"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Fat: 21.56%\nMuscle: 78.44%\nBFMI: 4.96\nWater: 57.87%",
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
        inputs: ["160"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Fat: 21.56%\nMuscle: 78.44%\nBFMI: 5.94\nWater: 57.87%",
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
        inputs: ["180"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Fat: 21.56%\nMuscle: 78.44%\nBFMI: 4.69\nWater: 57.87%",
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
      inputs: ["180"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Fat: 20.00%\nMuscle: 75.00%\nBFMI: 4.94\nWater: 60.00%",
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
      inputs: ["160"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Fat: 20.00%\nMuscle: 75.00%\nBFMI: 6.25\nWater: 60.00%",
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
    ],
    require: [
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: "Lab 3, task 4",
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
    id: 10,
    key: "expressions/restaurant",
    slug: "restaurant",
    title: "A restaurant bill for two",
    objective:
      "Read ten values and calculate a taxed bill after a gift certificate.",
    intro: [],
    what: "First add the eight ordered-item prices. Tax = subtotal * tax_rate / 100. Tab = subtotal + tax - gift. The gift is subtracted after tax. A negative tab means unused gift value. Read each price separately; this lab intentionally uses no loop or collection.",
    goal: "Work out a restaurant bill for two people who have a gift card.",
    steps: [
      "Read 10 decimals: the gift card, the tax percent, then 4 dish prices for person 1 and 4 for person 2.",
      "The subtotal is all 8 dishes. The tax is `subtotal * percent / 100`.",
      "The tab is subtotal plus tax, minus the gift card. It may be negative.",
      "Print `Subtotal:`, `Tax:` and `Tab:` with two decimals.",
    ],
    starter:
      "# Read ten values and calculate a taxed bill after a gift certificate.\n# Write your solution below.\n",
    hints: [
      "Plan the ten input reads before calculating. The eight prices form the subtotal; the tax and gift affect the final tab differently.",
      "A common mistake: Tax is added to the bill, not subtracted.",
      "The key line looks like this: `tab = subtotal + tax - gift`",
    ],
    example: {
      code: '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal + tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
      stdout: "Subtotal: 35.00\nTax: 3.50\nTab: 28.50",
      inputs: ["10", "10", "2", "8", "2", "3", "4", "9", "3", "4"],
      explanation:
        "The eight example prices sum to 35. A ten-percent tax adds 3.50, and the gift value of 10 is subtracted afterwards, leaving a tab of 28.50. Every price is read once.",
    },
    practice: {
      starter:
        "# Practice: A restaurant bill for two\n# Write your program below.\n",
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["20", "5", "4", "12", "3", "5", "6", "15", "4", "7"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Subtotal: 56.00\nTax: 2.80\nTab: 38.80",
          },
          {
            type: "inputsConsumed",
            count: 10,
          },
        ],
      },
      {
        id: "check-1",
        visibility: "hidden",
        inputs: ["10", "10", "2", "8", "2", "3", "4", "9", "3", "4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Subtotal: 35.00\nTax: 3.50\nTab: 28.50",
          },
          {
            type: "inputsConsumed",
            count: 10,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["100", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Subtotal: 36.00\nTax: 0.00\nTab: -64.00",
          },
          {
            type: "inputsConsumed",
            count: 10,
          },
        ],
      },
    ],
    practiceCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["20", "5", "4", "12", "3", "5", "6", "15", "4", "7"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Subtotal: 56.00\nTax: 2.80\nTab: 38.80",
        },
        {
          type: "inputsConsumed",
          count: 10,
        },
      ],
    },
    teachingCase: {
      id: "visible",
      visibility: "visible",
      inputs: ["10", "10", "2", "8", "2", "3", "4", "9", "3", "4"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Subtotal: 35.00\nTax: 3.50\nTab: 28.50",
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
        kind: "sourceFeature",
        feature: "comment",
        min: 1,
      },
      {
        kind: "call",
        name: "input",
        min: 1,
      },
    ],
    lab: "Lab 3, task 5",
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
