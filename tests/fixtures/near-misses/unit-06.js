export const nearMisses = [
  {
    levelId: 26,
    code: 'def signal():\n    print("Trail clear")',
    caseId: "define-without-call",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "Trail clear",
      actualStdout: "",
    },
  },
  {
    levelId: 27,
    code: 'def greet(name):\n    print("Welcome, Mira!")\n\ngreet("Mira")',
    caseId: "hard-coded-parameter-output",

    expectedFailure: "missing_requirement",
    probe: {
      function: "greet",
      args: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Mira!",
    },
  },
  {
    levelId: 27,
    code: 'def greet(name):\n    print(f"{\'Welcome\'}, {name}!")\n\ngreet("Mira")',
    caseId: "wrong-greeting-template",

    expectedFailure: "missing_requirement",
    probe: {
      function: "greet",
      args: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Ada!",
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    print(number * 2)\n\nprint(double(6))",
    caseId: "print-instead-of-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "double",
      args: [9],
      expectedReturn: 18,
      actualReturn: null,
      actualStdout: "18",
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    number * 2\n    return 12\n\nprint(double(6))",
    caseId: "decoy-number-use-hard-coded-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "double",
      args: [9],
      expectedReturn: 18,
      actualReturn: 12,
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    factor = 2\n    if number == 7:\n        factor = 3\n    return number * factor\n\nprint(double(6))",
    caseId: "nonliteral-return-factor",

    expectedFailure: "missing_requirement",
    returnShape: {
      valueNode: "BinOp",
      operator: "Mult",
      operands: [
        { kind: "parameter", name: "number" },
        { kind: "name", name: "factor" },
      ],
    },
    probe: {
      listedCalls: [
        { args: [6], value: 12 },
        { args: [0], value: 0 },
        { args: [9], value: 18 },
        { args: [-3], value: -6 },
      ],
      unseen: {
        args: [7],
        expectedReturn: 14,
        actualReturn: 21,
      },
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    return f"* {name} *"\n\nprint(badge("Mira"))',
    caseId: "ignored-custom-default-argument",

    expectedFailure: "missing_requirement",
    probe: {
      function: "badge",
      args: ["Sol", "#"],
      expectedReturn: "# Sol #",
      actualReturn: "* Sol *",
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    f"{symbol} {name} {symbol}"\n    return "* Mira *"\n\nprint(badge("Mira"))',
    caseId: "decoy-parameters-hard-coded-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "badge",
      args: ["Sol", "#"],
      expectedReturn: "# Sol #",
      actualReturn: "* Mira *",
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    ending = symbol\n    if name == "Eve":\n        ending = "!"\n    return f"{symbol} {name} {ending}"\n\nprint(badge("Mira"))',
    caseId: "noncanonical-return-template",

    expectedFailure: "missing_requirement",
    returnShape: {
      valueNode: "JoinedStr",
      template: "{symbol} {name} {ending}",
    },
    probe: {
      listedCalls: [
        { args: ["Mira"], value: "* Mira *" },
        { args: ["Sol", "#"], value: "# Sol #" },
        { args: ["Ada"], value: "* Ada *" },
      ],
      unseen: {
        args: ["Eve"],
        expectedReturn: "* Eve *",
        actualReturn: "* Eve !",
      },
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n        return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "return-inside-loop",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[3, 7, 5]],
      expectedReturn: [15, 2],
      actualReturn: [3, 0],
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= 5:\n            reached += 1\n    return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "fixed-target",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[2, 3], 3],
      expectedReturn: [5, 1],
      actualReturn: [5, 0],
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n    return (reached, total)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "reversed-tuple-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[3, 7, 5]],
      expectedReturn: [15, 2],
      actualReturn: [2, 15],
    },
  },
];
