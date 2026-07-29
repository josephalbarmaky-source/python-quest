export const nearMisses = [
  {
    levelId: 31,
    code: 'number = int(input())\n\ntry:\n    print(10 / number)\nexcept:\n    print("Cannot divide")',
    caseId: "bare-except",

    expectedFailure: "missing_requirement",
    probe: {
      expectedException: "ZeroDivisionError",
      actualException: null,
    },
  },
  {
    levelId: 32,
    code: 'def to_number(text):\n    try:\n        return int(text)\n    except:\n        return -1\n\nprint(to_number("12"))',
    caseId: "bare-except",

    expectedFailure: "missing_requirement",
    visible: "12",
  },
  {
    levelId: 31,
    code: 'number = int(input())\nresult = 10 / number\n\ntry:\n    print(result)\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    caseId: "risky-operation-outside-try",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["0"],
      expectedStdout: "Cannot divide",
      actualError: "ZeroDivisionError",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "negative-score-accepted",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["-1", "negative-score.txt"],
      expectedReturn: "invalid",
      actualReturn: "saved: -1",
    },
  },
  {
    levelId: 33,
    code: 'with open("route.txt", "w") as file:\n    file.write("north\\neast\\ncamp")\n\nprint("saved")',
    caseId: "missing-final-newline",

    expectedFailure: "visible_mismatch",
    probe: {
      path: "route.txt",
      expectedFile: "north\neast\ncamp\n",
      actualFile: "north\neast\ncamp",
    },
  },
  {
    levelId: 34,
    code: 'total = 0\n\nwith open("scores.txt", "w") as file:\n    file.write("4\\n7\\n")\n\nprint(total)',
    caseId: "write-instead-of-read",

    expectedFailure: "missing_requirement",
    probe: {
      seedFiles: { "scores.txt": "4\n7\n" },
      expectedStdout: "11",
      actualStdout: "0",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        with open(filename, "w") as file:\n            file.write("invalid")\n        return "invalid"\n    if score < 0:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "invalid-checkpoint-file-created",

    expectedFailure: "hidden_mismatch",
    probe: {
      function: "store_score",
      args: ["oops", "invalid-score.txt"],
      expectedFile: null,
      actualFile: "invalid",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    if 0 < 1:\n        pass\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "decoy-negative-comparison",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["-2", "negative-two.txt"],
      expectedReturn: "invalid",
      actualReturn: "saved: -2",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    if score < 0:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        file.read()\n    return f"saved: {score}"\n\nprint(store_score("12"))',
    caseId: "ignored-read-result",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["9", "camp-score.txt"],
      expectedReturn: "saved: 9",
      actualReturn: "saved: 9",
      readResultUsed: false,
    },
  },
  {
    levelId: 34,
    code: 'total = 0\n\nwith open("scores.txt") as file:\n    for line in file:\n        line.strip()\n\ntotal += int("11")\nprint(total)',
    caseId: "disconnected-file-accumulator",

    expectedFailure: "missing_requirement",
    probe: {
      seedFiles: { "scores.txt": "1\n2\n3\n" },
      expectedStdout: "6",
      actualStdout: "11",
    },
  },
];
