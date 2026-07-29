export const nearMisses = [
  {
    levelId: 6,
    code: 'name = input()\nprint(f"Welcome, Mira!")',
    caseId: "hard-coded-name",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Mira!",
    },
  },
  {
    levelId: 7,
    code: "width_text = input()\nheight_text = input()\nprint(width_text + height_text)",
    caseId: "missing-int-conversion",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4", "3"],
      expectedStdout: "12",
      actualStdout: "43",
    },
  },
  {
    levelId: 8,
    code: 'number = int(input())\nprint("True")\nprint("False")',
    caseId: "quoted-booleans",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["10"],
      expectedStdout: "False\nTrue",
      actualStdout: "True\nFalse",
    },
  },
  {
    levelId: 9,
    code: 'temperature = int(input())\nlabel = ""\nif temperature > 25:\n    label = "hot"\nif temperature <= 25:\n    if temperature >= 15:\n        label = "mild"\n    else:\n        label = "cold"\nprint(label)',
    caseId: "separate-if-blocks",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["30"],
      expectedStdout: "hot",
      actualStdout: "hot",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "scout"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "wrong-under-13-branch",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["Mia", "9"],
      expectedStdout: "Mia: apprentice",
      actualStdout: "Mia: scout",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age <= 13:\n    rank = "apprentice"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "age-13-apprentice",

    expectedFailure: "hidden_mismatch",
    probe: {
      inputs: ["Mia", "13"],
      expectedStdout: "Mia: scout",
      actualStdout: "Mia: apprentice",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "apprentice"\nelif age <= 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "age-18-scout",

    expectedFailure: "hidden_mismatch",
    probe: {
      inputs: ["Sol", "18"],
      expectedStdout: "Sol: explorer",
      actualStdout: "Sol: scout",
    },
  },
];
