export const nearMisses = [
  {
    levelId: 11,
    code: 'count = int(input())\n\nwhile count > 0:\n    print(count)\n\nprint("Go!")',
    caseId: "missing-while-update",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 11,
    code: 'count = int(input())\n\nwhile count > 0:\n    print(count)\n    count -= 2\n\nprint("Go!")',
    caseId: "wrong-decrement-step",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 12,
    code: "stop = int(input())\n\nfor number in range(stop + 1):\n    print(number)",
    caseId: "stop-inclusive-range",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["3"],
      expectedStdout: "0\n1\n2",
      actualStdout: "0\n1\n2\n3",
    },
  },
  {
    levelId: 13,
    code: "print(2)\nprint(5)\nprint(8)\nprint(11)",
    caseId: "manual-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "2\n5\n8\n11",
      actualStdout: "2\n5\n8\n11",
    },
  },
  {
    levelId: 14,
    code: "stop = int(input())\ntotal = 0\n\nfor number in range(1, stop + 1):\n    total += number\n    print(total)",
    caseId: "print-inside-accumulator-loop",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4"],
      expectedStdout: "10",
      actualStdout: "1\n3\n6\n10",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start + 1):\n    total += number * 0\n\nprint(f"Total: {total}")',
    caseId: "sum-is-zero",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 0",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, count + 1):\n    total += number\n\nprint(f"Total: {total}")',
    caseId: "sum-uses-changed-count",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 0",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start):\n    total += number\n\nprint(f"Total: {total}")',
    caseId: "checkpoint-range-excludes-start",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 6",
    },
  },
];
