export default [
  {
    id: 19,
    key: "foundations/reassignment",
    slug: "reassignment",
    title: "Follow a changing value",
    objective: "Trace a balance through three updates.",
    intro: [],
    what: "An assignment evaluates its right side using the current values before replacing the name on the left. Keeping a running balance means each later statement sees the balance left by the earlier statement. Print each stage to make the sequence visible.",
    task: "Start balance at 40. Add 15, print it; subtract 8, print it; double the remaining balance, print it.",
    starter:
      "# Trace a balance through three updates.\n# Write your solution below.\n",
    criteria: [
      "Start balance at 40. Add 15, print it; subtract 8, print it; double the remaining balance, print it.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "An assignment evaluates its right side using the current values before replacing the name on the left. Keeping a running balance means each later statement sees the balance left by the earlier statement. Print each stage to make the sequence visible.",
      "Check this likely mistake: The withdrawal uses the current balance, not the original balance.",
    ],
    example: {
      code: "balance = 30\nbalance = balance + 10\nprint(balance)\nbalance = balance - 5\nprint(balance)\nbalance = balance * 2\nprint(balance)",
      stdout: "40\n35\n70",
      inputs: [],
      explanation:
        "Follow the example in order. Its starting values differ from the independent task. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Trace a balance through three updates.",
      brief:
        "Begin with a balance of 50. Increase it by 10 and display the balance; decrease it by 5 and display it; then double the remaining balance and display it. Update the same variable at each stage. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Follow a changing value\n# Write your program below.\n",
      hints: [
        "Start by storing the practice data from the brief. Decide which values are fixed and which results your program must calculate.",
        "Trace the balance after each update. Every later operation uses the most recently stored value.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Follow a changing value\n# Write your program below.\n",
        stdout: "60\n55\n110",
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
            value: "55\n47\n94",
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
          value: "60\n55\n110",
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
          value: "40\n35\n70",
        },
      ],
    },
    practiceRequire: [{ kind: "node", node: "Store", min: 4 }],
    require: [
      {
        kind: "node",
        node: "Store",
        min: 4,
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
    ],
  },
  {
    id: 20,
    key: "foundations/labels",
    slug: "labels",
    title: "Labels without quoted variables",
    objective: "Combine a text label and a calculated value.",
    intro: ["C_STR", "C_NEWLINE_ESCAPE"],
    what: "Text in quotes is copied literally. A variable name outside quotes supplies its stored value. str(value) creates text from a number; print can also receive a label and value separately. A newline escape \\n inside a string starts a new output line.",
    task: "Read an integer count. Calculate total=count*6. Print Tickets: count on one line and Total: total on the next, with one space after each colon.",
    starter:
      "# Combine a text label and a calculated value.\n# Write your solution below.\n",
    criteria: [
      "Read an integer count. Calculate total=count*6. Print Tickets: count on one line and Total: total on the next, with one space after each colon.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Text in quotes is copied literally. A variable name outside quotes supplies its stored value. str(value) creates text from a number; print can also receive a label and value separately. A newline escape \\n inside a string starts a new output line.",
      "Check this likely mistake: A quoted name is literal text, so its value is never displayed.",
    ],
    example: {
      code: 'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total:", total)',
      stdout: "Tickets: 3\nTotal: 18",
      inputs: ["3"],
      explanation:
        "Follow the example in order. It reads 3. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Combine a text label and a calculated value.",
      brief:
        "Read a whole-number ticket count. Each ticket costs 6. Calculate the total and display Tickets: with the count, then Total: with the cost, using one space after each colon. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Labels without quoted variables\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Keep the ticket count and calculated cost separate so each label reports the right quantity.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Labels without quoted variables\n# Write your program below.\n",
        stdout: "Tickets: 0\nTotal: 0",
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
        inputs: ["4"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Tickets: 4\nTotal: 24",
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
        inputs: ["3"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Tickets: 3\nTotal: 18",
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
            value: "Tickets: 0\nTotal: 0",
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
          value: "Tickets: 0\nTotal: 0",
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
      inputs: ["3"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Tickets: 3\nTotal: 18",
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
    ],
  },
  {
    id: 21,
    key: "foundations/precedence",
    slug: "precedence",
    title: "A carefully grouped average",
    objective: "Correct an expression by grouping the intended sum.",
    intro: [],
    what: "Multiplication and division happen before addition and subtraction. To average two values, divide their entire sum by two. Trace the ungrouped expression on paper, then add parentheses around the sum. Parentheses express the intended calculation, not just decoration.",
    task: "Read two decimal numbers and calculate their arithmetic mean, giving each number equal weight. Display Mean: followed by the result with two decimal places.",
    starter:
      "# Calculate the mean of two entered numbers.\n# Write your program below.\n",
    criteria: [
      "Read two decimal numbers and calculate their arithmetic mean, giving each number equal weight. Display Mean: followed by the result with two decimal places.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Multiplication and division happen before addition and subtraction. To average two values, divide their entire sum by two. Trace the ungrouped expression on paper, then add parentheses around the sum. Parentheses express the intended calculation, not just decoration.",
      "Check this likely mistake: Only the second value is halved when the sum is not grouped.",
    ],
    example: {
      code: 'a = float(input())\nb = float(input())\nmean = (a + b) / 2\nprint(f"Mean: {mean:.2f}")',
      stdout: "Mean: 4.00",
      inputs: ["2", "6"],
      explanation:
        "Follow the example in order. It reads 2, 6. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Correct an expression by grouping the intended sum.",
      brief:
        "Read two decimal numbers and calculate their arithmetic mean, giving each number equal weight. Display Mean: followed by the result with two decimal places. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: A carefully grouped average\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "The two values must contribute equally; group the sum before dividing.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: A carefully grouped average\n# Write your program below.\n",
        stdout: "Mean: 0.00",
        inputs: ["-5", "5"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["8", "12"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Mean: 10.00",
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
        inputs: ["2", "6"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Mean: 4.00",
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
        inputs: ["-5", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Mean: 0.00",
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
      inputs: ["-5", "5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Mean: 0.00",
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
      inputs: ["2", "6"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Mean: 4.00",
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
    ],
  },
  {
    id: 22,
    key: "foundations/conversion",
    slug: "conversion",
    title: "Trace text and numeric values",
    objective: "Convert entered digits before adding a fee.",
    intro: ["C_TYPE"],
    what: 'The text "12" and the integer 12 are different values. input() always returns text. Convert at the boundary, then keep the calculation numeric until the display step. type(value) can help inspect a value while debugging; remove diagnostic output from the final answer.',
    task: "Read an integer price. Add a fixed fee of 7 and print Pay: followed by the total as an integer.",
    starter:
      "# Convert entered digits before adding a fee.\n# Write your solution below.\n",
    criteria: [
      "Read an integer price. Add a fixed fee of 7 and print Pay: followed by the total as an integer.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      'The text "12" and the integer 12 are different values. input() always returns text. Convert at the boundary, then keep the calculation numeric until the display step. type(value) can help inspect a value while debugging; remove diagnostic output from the final answer.',
      "Check this likely mistake: The fee increases the payment.",
    ],
    example: {
      code: 'price = int(input())\npay = price + 7\nprint("Pay:", pay)',
      stdout: "Pay: 37",
      inputs: ["30"],
      explanation:
        "Follow the example in order. It reads 30. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Convert entered digits before adding a fee.",
      brief:
        "Read an integer price. Add a fixed fee of 7 and print Pay: followed by the total as an integer. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Trace text and numeric values\n# Write your program below.\n",
      hints: [
        "Start by identifying the value to read. The sample supplies 1 input line in order; choose text, integer or decimal storage to match the brief.",
        "Convert the entered price before adding the fixed fee so the operation is numeric.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Trace text and numeric values\n# Write your program below.\n",
        stdout: "Pay: 7",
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
        inputs: ["12"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Pay: 19",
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
        inputs: ["30"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Pay: 37",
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
            value: "Pay: 7",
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
          value: "Pay: 7",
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
      inputs: ["30"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Pay: 37",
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
    ],
  },
  {
    id: 23,
    key: "foundations/swap",
    slug: "swap",
    title: "Preserve a value before replacing it",
    objective: "Swap two stored values using a temporary variable.",
    intro: [],
    what: "Reassigning a name loses its previous value unless another name still stores it. Save the first value in a temporary variable, move the second into the first, then restore the saved value into the second. This three-step sequence avoids tuples, which come later.",
    task: "Read two text values into first and second. Swap their stored values using a temporary variable, then print first and second on separate lines.",
    starter:
      "# Swap two stored values using a temporary variable.\n# Write your solution below.\n",
    criteria: [
      "Read two text values into first and second. Swap their stored values using a temporary variable, then print first and second on separate lines.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "Reassigning a name loses its previous value unless another name still stores it. Save the first value in a temporary variable, move the second into the first, then restore the saved value into the second. This three-step sequence avoids tuples, which come later.",
      "Check this likely mistake: Overwriting both names with the same current value loses the original first value.",
    ],
    example: {
      code: "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(second)",
      stdout: "blue\nred",
      inputs: ["red", "blue"],
      explanation:
        "Follow the example in order. It reads red, blue. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective: "Practice: Swap two stored values using a temporary variable.",
      brief:
        "Read two text values into first and second. Swap their stored values using a temporary variable, then print first and second on separate lines. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Preserve a value before replacing it\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 2 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Save one original value before overwriting it. The temporary name prevents losing that value.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Preserve a value before replacing it\n# Write your program below.\n",
        stdout: "right\nleft",
        inputs: ["left", "right"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["north", "south"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "south\nnorth",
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
        inputs: ["red", "blue"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "blue\nred",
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
        inputs: ["left", "right"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "right\nleft",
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
      inputs: ["left", "right"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "right\nleft",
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
      inputs: ["red", "blue"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "blue\nred",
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
        kind: "node",
        node: "Assign",
        min: 5,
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
    ],
  },
  {
    id: 24,
    key: "foundations/receipt",
    slug: "receipt",
    title: "Checkpoint: a small receipt",
    objective: "Combine typed input, a percentage fee, and a precise receipt.",
    intro: [],
    what: "A receipt is a sequence of small calculations: subtotal = quantity*unit_price, fee = subtotal*fee_percent/100, total = subtotal+fee. Keep each intermediate value so you can compare it with a hand calculation. Format money only at display time.",
    task: "Read integer quantity, float unit_price, float fee_percent. Print Items: quantity, Subtotal: amount, Fee: amount, Total: amount on four lines; money uses two decimals.",
    starter:
      "# Combine typed input, a percentage fee, and a precise receipt.\n# Write your solution below.\n",
    criteria: [
      "Read integer quantity, float unit_price, float fee_percent. Print Items: quantity, Subtotal: amount, Fee: amount, Total: amount on four lines; money uses two decimals.",
      "Match the sample labels, line order, and decimal places exactly.",
      "Use the mission technique; calculate or process the data rather than printing a copied answer.",
    ],
    hints: [
      "Identify the input or starting data and the one result this mission needs.",
      "A receipt is a sequence of small calculations: subtotal = quantity*unit_price, fee = subtotal*fee_percent/100, total = subtotal+fee. Keep each intermediate value so you can compare it with a hand calculation. Format money only at display time.",
      "Check this likely mistake: The displayed total must include the fee.",
    ],
    example: {
      code: 'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal + fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
      stdout: "Items: 2\nSubtotal: 24.00\nFee: 1.20\nTotal: 25.20",
      inputs: ["2", "12", "5"],
      explanation:
        "Follow the example in order. It reads 2, 12, 5. Trace each updated value before the next statement uses it; the output below shows the result of those exact example values.",
    },
    practice: {
      objective:
        "Practice: Combine typed input, a percentage fee, and a precise receipt.",
      brief:
        "Read integer quantity, float unit_price, float fee_percent. Print Items: quantity, Subtotal: amount, Fee: amount, Total: amount on four lines; money uses two decimals. Write the program yourself, then run it with the practice sample below.",
      starter:
        "# Practice: Checkpoint: a small receipt\n# Write your program below.\n",
      hints: [
        "Start by identifying the values to read. The sample supplies 3 input lines in order; choose text, integer or decimal storage to match the brief.",
        "Compute the item subtotal before calculating a percentage fee on it.",
        "Trace your own program with the sample data. Check the displayed labels, line order and precision, and any required file contents.",
      ],
      example: {
        code: "# Practice: Checkpoint: a small receipt\n# Write your program below.\n",
        stdout: "Items: 3\nSubtotal: 25.50\nFee: 2.55\nTotal: 28.05",
        inputs: ["3", "8.5", "10"],
        seedFiles: {},
        explanation:
          "Use these inputs and expected results to check the program you write. This sample does not supply exercise code.",
      },
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: ["3", "8.5", "10"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Items: 3\nSubtotal: 25.50\nFee: 2.55\nTotal: 28.05",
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
        inputs: ["2", "12", "5"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Items: 2\nSubtotal: 24.00\nFee: 1.20\nTotal: 25.20",
          },
          {
            type: "inputsConsumed",
            count: 3,
          },
        ],
      },
      {
        id: "check-2",
        visibility: "hidden",
        inputs: ["0", "9", "10"],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "stdoutExact",
            value: "Items: 0\nSubtotal: 0.00\nFee: 0.00\nTotal: 0.00",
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
      inputs: ["3", "8.5", "10"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Items: 3\nSubtotal: 25.50\nFee: 2.55\nTotal: 28.05",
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
      inputs: ["2", "12", "5"],
      seedFiles: {},
      setup: [],
      assertions: [
        {
          type: "stdoutExact",
          value: "Items: 2\nSubtotal: 24.00\nFee: 1.20\nTotal: 25.20",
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
    ],
  },
];
