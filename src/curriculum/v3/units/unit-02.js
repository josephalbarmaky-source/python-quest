export default [
  {
    id: 6,
    key: "expressions/identifiers",
    slug: "identifiers",
    title: "Names Python can read",
    objective: "Recognise valid identifiers and use them in assignments.",
    intro: [],
    what: "An identifier may contain letters, digits, and underscores, but cannot begin with a digit. Spaces and symbols such as & or @ are not allowed. Capitalisation matters. A Python keyword such as for cannot be a variable name; fOrM is different because case matters.",
    task: "For the six names _salesman1, room&Board, fOrM_1040, 1040B, @variable, INCOME 2008: assign the valid names the values 12 and 40 respectively, print their sum, then print the four invalid names on separate lines in the given order. Invalid names must be quoted text.",
    starter:
      "# Recognise valid identifiers and use them in assignments.\n# Write your solution below.\n",
    criteria: [
      "For the six names _salesman1, room&Board, fOrM_1040, 1040B, @variable, INCOME 2008: assign the valid names the values 12 and 40 respectively, print their sum, then print the four invalid names on separate lines in the given order. Invalid names must be quoted text.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "An identifier may contain letters, digits, and underscores, but cannot begin with a digit. Spaces and symbols such as & or @ are not allowed. Capitalisation matters. A Python keyword such as for cannot be a variable name; fOrM is different because case matters.",
      "Check this likely mistake: A mixed-case name beginning with a letter is valid; a leading digit is not.",
    ],
    example: {
      code: '_guide1 = 8\nmap_2026 = 20\nprint(_guide1 + map_2026)\nprint("trail&camp")\nprint("1020B")\nprint("@place")\nprint("CAMP NAME")',
      stdout: "28\ntrail&camp\n1020B\n@place\nCAMP NAME",
      inputs: [],
      explanation:
        "The example uses _guide1 and map_2026 as valid identifiers. Their values add to 28. Names containing &, a leading digit, @ or a space are printed as quoted text, so Python does not try to interpret them as identifiers.",
    },
    practice: {
      objective:
        "Practice: Recognise valid identifiers and use them in assignments.",
      brief:
        "Consider these names in order: _guide1, trail&camp, map_2026, 1020B, @place, CAMP NAME. Use the two valid identifiers to store 6 and 20 respectively. Display their sum, then display each invalid name as text on its own line in the original order. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Names Python can read\n# Write your program below.\n",
      hints: [
        "Start by storing the practice data from the brief. Decide which values are fixed and which results your program must calculate.",
        "Check the first character and every later character of each candidate name. Invalid names can still be displayed as text.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Names Python can read\n# Write your program below.\n",
        stdout: "26\ntrail&camp\n1020B\n@place\nCAMP NAME",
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
    task: "Store grades 85, 90, 78, 92, 88 in five separate variables. Calculate their mean and print Average: followed by the mean to two decimal places.",
    starter:
      "# Store five separate grades and calculate their arithmetic mean.\n# Write your solution below.\n",
    criteria: [
      "Store grades 85, 90, 78, 92, 88 in five separate variables. Calculate their mean and print Average: followed by the mean to two decimal places.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "The mean is the total divided by the number of values: mean = (g1 + g2 + g3 + g4 + g5) / 5. Parentheses ensure the entire sum is divided. Five separate variables preserve the lab workload before lists are introduced. Print the result using .2f.",
      "Check this likely mistake: Five grades require a denominator of five.",
    ],
    example: {
      code: 'g1 = 60\ng2 = 75\ng3 = 80\ng4 = 65\ng5 = 70\naverage = (g1 + g2 + g3 + g4 + g5) / 5\nprint(f"Average: {average:.2f}")',
      stdout: "Average: 70.00",
      inputs: [],
      explanation:
        "The five example grades sum to 350. Parentheses make the complete sum the numerator, and division by five gives 70. The output format preserves both trailing zeros.",
    },
    practice: {
      objective:
        "Practice: Store five separate grades and calculate their arithmetic mean.",
      brief:
        "Store the grades 90, 75, 80, 65 and 70 in five separate variables. Calculate their arithmetic mean. Display Average: followed by the mean with two decimal places. Write the program yourself, then run it with the practice sample below.",
      starter: "# Practice: Average five grades\n# Write your program below.\n",
      hints: [
        "Start by storing the practice data from the brief. Decide which values are fixed and which results your program must calculate.",
        "Keep five named values, form their total, and account for all five grades when finding the mean.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Average five grades\n# Write your program below.\n",
        stdout: "Average: 76.00",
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
    task: "Read a Fahrenheit temperature as a decimal number. Convert it to Celsius using the formula in Learn. Display Celsius: followed by the result with one decimal place.",
    starter:
      "# Translate a grouped conversion formula into Python.\n# Write your solution below.\n",
    criteria: [
      "Read a Fahrenheit temperature as a decimal number. Convert it to Celsius using the formula in Learn. Display Celsius: followed by the result with one decimal place.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Use C = (F - 32) * 5 / 9. Subtract 32 before multiplying by 5; parentheses make that order explicit. Input may contain decimals. Display Celsius to one decimal place. The physical formula is provided so this mission tests translation and formatting.",
      "Check this likely mistake: Without grouping, multiplication occurs before subtraction.",
    ],
    example: {
      code: 'fahrenheit = float(input())\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
      stdout: "Celsius: 10.0",
      inputs: ["50"],
      explanation:
        "The example starts at 50 Fahrenheit. Subtracting 32 gives 18, multiplying by five gives 90, and dividing by nine gives 10.0 Celsius.",
    },
    practice: {
      objective:
        "Practice: Translate a grouped conversion formula into Python.",
      brief:
        "Read a Fahrenheit temperature as a decimal number. Convert it to Celsius using the formula in Learn. Display Celsius: followed by the result with one decimal place. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Fahrenheit to Celsius\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Translate the conversion formula in stages; the subtraction must happen before scaling.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Fahrenheit to Celsius\n# Write your program below.\n",
        stdout: "Celsius: 0.0",
        inputs: ["32"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    what: "Use fat_percent = fat / weight * 100, muscle_percent = lean / weight * 100, water_percent = water / weight * 100, and BFMI = fat / height_metres ** 2. Convert height_cm / 100 first. These are arithmetic exercise formulas using supplied data, not a health assessment.",
    task: "Use a body weight of 70.5 kg, fat mass of 15.2 kg, lean mass of 55.3 kg, and water mass of 40.8 kg. Read a positive height in centimetres. Using the formulas in Learn, report fat percentage, muscle percentage, BFMI, and water percentage on four lines. Use the labels Fat:, Muscle:, BFMI:, Water: with two decimals; add % only to the percentages.",
    starter:
      "# Calculate four percentages and indices from supplied measurements.\n# Write your solution below.\n",
    criteria: [
      "Use a body weight of 70.5 kg, fat mass of 15.2 kg, lean mass of 55.3 kg, and water mass of 40.8 kg. Read a positive height in centimetres. Using the formulas in Learn, report fat percentage, muscle percentage, BFMI, and water percentage on four lines. Use the labels Fat:, Muscle:, BFMI:, Water: with two decimals; add % only to the percentages.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Use fat_percent = fat / weight * 100, muscle_percent = lean / weight * 100, water_percent = water / weight * 100, and BFMI = fat / height_metres ** 2. Convert height_cm / 100 first. These are arithmetic exercise formulas using supplied data, not a health assessment.",
      "Check this likely mistake: The BFMI denominator uses metres, not centimetres.",
    ],
    example: {
      code: 'weight = 80.0\nfat = 16.0\nlean = 60.0\nwater = 48.0\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_m ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
      stdout: "Fat: 20.00%\nMuscle: 75.00%\nBFMI: 6.25\nWater: 60.00%",
      inputs: ["160"],
      explanation:
        "The example height is 160 cm, so height_m becomes 1.6. Percentages compare each measurement with the 80 kg example weight. BFMI instead divides 16 by 1.6 squared, producing 6.25.",
    },
    practice: {
      objective:
        "Practice: Calculate four percentages and indices from supplied measurements.",
      brief:
        "Use a body weight of 80.0 kg, fat mass of 16.0 kg, lean mass of 60.0 kg, and water mass of 48.0 kg. Read a positive height in centimetres. Apply the formulas in Learn to report Fat:, Muscle:, BFMI:, and Water: on four lines with two decimals. Add a percent sign only to the three percentages. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Four linked measurements\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Convert the height to metres before calculating BFMI. Each percentage compares a component mass with total body weight.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Four linked measurements\n# Write your program below.\n",
        stdout: "Fat: 20.00%\nMuscle: 75.00%\nBFMI: 4.94\nWater: 60.00%",
        inputs: ["180"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
    task: "Start with short algorithm comments. Read gift, tax_rate percent, then appetizer, entree, drinks, dessert for person 1 and the same four for person 2 (10 inputs). Print Subtotal:, Tax:, Tab: with two decimals. Preserve negative tabs.",
    starter:
      "# Read ten values and calculate a taxed bill after a gift certificate.\n# Write your solution below.\n",
    criteria: [
      "Start with short algorithm comments. Read gift, tax_rate percent, then appetizer, entree, drinks, dessert for person 1 and the same four for person 2 (10 inputs). Print Subtotal:, Tax:, Tab: with two decimals. Preserve negative tabs.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "First add the eight ordered-item prices. Tax = subtotal * tax_rate / 100. Tab = subtotal + tax - gift. The gift is subtracted after tax. A negative tab means unused gift value. Read each price separately; this lab intentionally uses no loop or collection.",
      "Check this likely mistake: Tax is added to the bill, not subtracted.",
    ],
    example: {
      code: '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal + tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
      stdout: "Subtotal: 35.00\nTax: 3.50\nTab: 28.50",
      inputs: ["10", "10", "2", "8", "2", "3", "4", "9", "3", "4"],
      explanation:
        "The eight example prices sum to 35. A ten-percent tax adds 3.50, and the gift value of 10 is subtracted afterwards, leaving a tab of 28.50. Every price is read once.",
    },
    practice: {
      objective:
        "Practice: Read ten values and calculate a taxed bill after a gift certificate.",
      brief:
        "Start with short algorithm comments. Read gift, tax_rate percent, then appetizer, entree, drinks, dessert for person 1 and the same four for person 2 (10 inputs). Print Subtotal:, Tax:, Tab: with two decimals. Preserve negative tabs. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: A restaurant bill for two\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 10 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Plan the ten input reads before calculating. The eight prices form the subtotal; the tax and gift affect the final tab differently.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: A restaurant bill for two\n# Write your program below.\n",
        stdout: "Subtotal: 56.00\nTax: 2.80\nTab: 38.80",
        inputs: ["20", "5", "4", "12", "3", "5", "6", "15", "4", "7"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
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
