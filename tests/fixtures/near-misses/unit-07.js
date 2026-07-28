export const nearMisses = [
  {
    levelId: 31,
    code: 'number = int(input())\n\ntry:\n    print(10 / number)\nexcept:\n    print("Cannot divide")',
    expectedFailure: "bare-except",
    probe: {
      expectedException: "ZeroDivisionError",
      actualException: null,
    },
  },
  {
    levelId: 31,
    code: 'number = int(input())\nresult = 10 / number\n\ntry:\n    print(result)\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    expectedFailure: "risky-operation-outside-try",
    probe: {
      inputs: ["0"],
      expectedStdout: "Cannot divide",
      actualError: "ZeroDivisionError",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    expectedFailure: "negative-score-accepted",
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
    expectedFailure: "missing-final-newline",
    probe: {
      path: "route.txt",
      expectedFile: "north\neast\ncamp\n",
      actualFile: "north\neast\ncamp",
    },
  },
  {
    levelId: 34,
    code: 'total = 0\n\nwith open("scores.txt", "w") as file:\n    file.write("4\\n7\\n")\n\nprint(total)',
    expectedFailure: "write-instead-of-read",
    probe: {
      seedFiles: { "scores.txt": "4\n7\n" },
      expectedStdout: "11",
      actualStdout: "0",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        with open(filename, "w") as file:\n            file.write("invalid")\n        return "invalid"\n    if score < 0:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    expectedFailure: "invalid-checkpoint-file-created",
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
    expectedFailure: "decoy-negative-comparison",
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
    expectedFailure: "ignored-read-result",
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
    expectedFailure: "disconnected-file-accumulator",
    probe: {
      seedFiles: { "scores.txt": "1\n2\n3\n" },
      expectedStdout: "6",
      actualStdout: "11",
    },
  },
];
