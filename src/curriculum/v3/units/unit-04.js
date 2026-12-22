export default [
  {
    id: 19,
    key: "foundations/reassignment",
    slug: "reassignment",
    title: "Follow a changing value",
    objective: "Trace a balance through three updates.",
    intro: [],
    what: "You can give a variable a new value at any time. `balance = balance + 10` takes the old value, adds 10, and stores the answer under the same name.",
    goal: "Change a balance three times and show it after each change.",
    steps: [
      "Start `balance` at `40`.",
      "Add `15` and print it.",
      "Subtract `8` and print it.",
      "Double it and print it.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Trace the balance after each update. Every later operation uses the most recently stored value.",
      "A common mistake: The withdrawal uses the current balance, not the original balance.",
      "The key line looks like this: `balance = balance + 15`",
    ],
    example: {
      code: "balance = 30\nbalance = balance + 10\nprint(balance)\nbalance = balance - 5\nprint(balance)\nbalance = balance * 2\nprint(balance)",
      stdout: "40\n35\n70",
      inputs: [],
    },
    practice: {
      goal: "Change a balance three times and show it after each change.",
      steps: [
        "Start `balance` at `50`.",
        "Add `10` and print it.",
        "Subtract `5` and print it.",
        "Double it and print it.",
      ],
      starter: "# Write your code here.\n",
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
    practiceRequire: [
      {
        kind: "node",
        node: "Store",
        min: 4,
      },
    ],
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
    what: "Text in quotes prints exactly as you typed it. A name without quotes prints its value. Put a comma between them to print both on one line.",
    goal: "Show how many tickets were bought and what they cost.",
    steps: [
      "Read the number of tickets (a whole number).",
      "Each ticket costs `6`. Work out the total.",
      "Print a `Tickets:` line, then a `Total:` line.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Keep the ticket count and calculated cost separate so each label reports the right quantity.",
      "A common mistake: A quoted name is literal text, so its value is never displayed.",
      'The key line looks like this: `print("Total:", count * 6)`',
    ],
    example: {
      code: 'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total:", total)',
      stdout: "Tickets: 3\nTotal: 18",
      inputs: ["3"],
    },
    practice: {
      starter: "# Write your code here.\n",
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
    what: "Python multiplies and divides before it adds. To average two numbers, put the sum in parentheses so it happens first.",
    goal: "Find the number halfway between two numbers.",
    steps: [
      "Read two decimals.",
      "Add them first, then divide by 2. Use parentheses for this.",
      "Print `Mean:` and the result with two decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "The two values must contribute equally; group the sum before dividing.",
      "A common mistake: Only the second value is halved when the sum is not grouped.",
      "The key line looks like this: `mean = (a + b) / 2`",
    ],
    example: {
      code: 'a = float(input())\nb = float(input())\nmean = (a + b) / 2\nprint(f"Mean: {mean:.2f}")',
      stdout: "Mean: 4.00",
      inputs: ["2", "6"],
    },
    practice: {
      starter: "# Write your code here.\n",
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
    what: "`input()` always gives you text, even when you type a number. Wrap it in `int()` before you do maths with it.",
    goal: "Add a fixed fee to a price.",
    steps: [
      "Read the price as a whole number.",
      "Add a fee of `7`.",
      "Print `Pay:` and the total.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Convert the entered price before adding the fixed fee so the operation is numeric.",
      "A common mistake: The fee increases the payment.",
      "The key line looks like this: `price = int(input())`",
    ],
    example: {
      code: 'price = int(input())\npay = price + 7\nprint("Pay:", pay)',
      stdout: "Pay: 37",
      inputs: ["30"],
    },
    practice: {
      starter: "# Write your code here.\n",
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
    title: "Swap two values",
    objective: "Swap two stored values using a temporary variable.",
    intro: [],
    what: "When you give a variable a new value, the old one is gone. To swap two values, first save one of them in a third variable.",
    goal: "Swap the values of two variables.",
    steps: [
      "Read text into `first`, then into `second`.",
      "Swap them. A third variable can hold one value while you do it.",
      "Print `first`, then `second`.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Save one original value before overwriting it. The temporary name prevents losing that value.",
      "A common mistake: Overwriting both names with the same current value loses the original first value.",
      "The key line looks like this: `temp = first`",
    ],
    example: {
      code: "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(second)",
      stdout: "blue\nred",
      inputs: ["red", "blue"],
    },
    practice: {
      starter: "# Write your code here.\n",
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
    what: "Work out a receipt in small steps: the subtotal, then the fee, then the total. The fee is `subtotal * fee_percent / 100`.",
    goal: "Print a small receipt with a fee added.",
    steps: [
      "Read the quantity (whole number), the unit price (decimal) and the fee percent (decimal).",
      "The subtotal is quantity times price. The fee is `subtotal * percent / 100`.",
      "Print `Items:`, `Subtotal:`, `Fee:` and `Total:` on four lines. Show money with two decimals.",
    ],
    starter: "# Write your code here.\n",
    hints: [
      "Compute the item subtotal before calculating a percentage fee on it.",
      "A common mistake: The displayed total must include the fee.",
      "The key line looks like this: `fee = subtotal * fee_percent / 100`",
    ],
    example: {
      code: 'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal + fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
      stdout: "Items: 2\nSubtotal: 24.00\nFee: 1.20\nTotal: 25.20",
      inputs: ["2", "12", "5"],
    },
    practice: {
      starter: "# Write your code here.\n",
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
