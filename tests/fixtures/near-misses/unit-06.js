export const nearMisses = [
  {
    levelId: 26,
    code: 'def signal():\n    print("Trail clear")',
    expectedFailure: "define-without-call",
    probe: {
      inputs: [],
      expectedStdout: "Trail clear",
      actualStdout: "",
    },
  },
  {
    levelId: 27,
    code: 'def greet(name):\n    print("Welcome, Mira!")\n\ngreet("Mira")',
    expectedFailure: "hard-coded-parameter-output",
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
    expectedFailure: "wrong-greeting-template",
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
    expectedFailure: "print-instead-of-return",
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
    expectedFailure: "decoy-number-use-hard-coded-return",
    probe: {
      function: "double",
      args: [9],
      expectedReturn: 18,
      actualReturn: 12,
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    return f"* {name} *"\n\nprint(badge("Mira"))',
    expectedFailure: "ignored-custom-default-argument",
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
    expectedFailure: "decoy-parameters-hard-coded-return",
    probe: {
      function: "badge",
      args: ["Sol", "#"],
      expectedReturn: "# Sol #",
      actualReturn: "* Mira *",
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n        return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    expectedFailure: "return-inside-loop",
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
    expectedFailure: "fixed-target",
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
    expectedFailure: "reversed-tuple-return",
    probe: {
      function: "analyze",
      args: [[3, 7, 5]],
      expectedReturn: [15, 2],
      actualReturn: [2, 15],
    },
  },
];
