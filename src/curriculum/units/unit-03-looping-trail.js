const levels = [
  {
    id: 11,
    slug: "while-the-torch-burns",
    unitId: 3,
    kind: "lesson",
    title: "While the Torch Burns",
    objective:
      "Repeat while a condition stays true and update the loop variable.",
    permittedThroughLevel: 11,
    introducedConcepts: ["C_WHILE_LOOP", "C_NAME_AUG_ASSIGN"],
    lesson: {
      what: "A `while` loop repeats while its condition is `True`. Something inside must eventually change that condition.",
      why: "While loops fit repetition whose length depends on changing state.",
      example: {
        code: "fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1",
        stdout: "2\n1",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "For a positive starting number, print every number down to 1 and then `Go!`.",
      constraints: [
        "Require `While`, a comparison on `count`, and a decrement in the loop.",
        "Visible `3` -> `3\n2\n1\nGo!`; hidden `1` and `5` sequences.",
        "Hard timeout catches a missing update.",
      ],
      starter: {
        kind: "inline",
        code: "count = int(input())\n\n# Count down to 1 with while, then print Go!",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-11",
      hints: [
        "Repeat while `count` is greater than zero.",
        "Print before subtracting one.",
        "Inside the loop, use `count -= 1`.",
      ],
      feedback: {
        "infinite-loop": "The count must change inside the loop.",
        "missing-1": "Print the current value before decreasing it.",
      },
      success: "The countdown landed cleanly.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 12,
    slug: "for-every-step",
    unitId: 3,
    kind: "lesson",
    title: "For Every Step",
    objective: "Use `for` with `range(stop)` to visit a known sequence.",
    permittedThroughLevel: 12,
    introducedConcepts: ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"],
    lesson: {
      what: "A `for` loop gives a name to each value in a sequence. `range(stop)` produces whole numbers from 0 up to, but not including, stop.",
      why: "For loops make fixed repetition concise and safe.",
      example: {
        code: "for step in range(3):\n    print(step)",
        stdout: "0\n1\n2",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print 0 through `stop - 1`, one value per line.",
      constraints: [
        "Require `For` iterating over `range(stop)`.",
        "Visible `3` -> `0\n1\n2`; hidden `1` -> `0` and `4` -> `0\n1\n2\n3`.",
      ],
      starter: {
        kind: "inline",
        code: "stop = int(input())\n\n# Print each number supplied by range(stop).",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-12",
      hints: [
        "`range(stop)` already creates the needed numbers.",
        "The loop variable changes automatically.",
        "Use `for number in range(stop):`.",
      ],
      feedback: {
        "printing-stop-too": "A range stops before its stop value.",
        "manually-updating-loop-variable":
          "A for loop moves to the next range value for you.",
      },
      success: "Every step in the range was visited.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 13,
    slug: "shape-a-range",
    unitId: 3,
    kind: "lesson",
    title: "Shape a Range",
    objective: "Control a range with start, stop, and step.",
    permittedThroughLevel: 13,
    introducedConcepts: ["C_RANGE_MULTI_ARGUMENT"],
    lesson: {
      what: "`range(start, stop, step)` begins at start and changes by step until just before stop.",
      why: "A shaped range can skip directly to the values a task needs.",
      example: {
        code: "for n in range(1, 7, 2):\n    print(n)",
        stdout: "1\n3\n5",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print `2`, `5`, `8`, and `11`, one per line, using one three-argument range.",
      constraints: [
        "Require one `For`, one three-positional-argument `range`, and exact stdout.",
        "Reject separate print statements.",
      ],
      starter: {
        kind: "inline",
        code: "# Choose start, stop, and step.\nfor number in range(0, 1, 1):\n    print(number)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-13",
      hints: [
        "The first value tells you start.",
        "The values increase by 3.",
        "The stop must be greater than 11 because range excludes it.",
      ],
      feedback: {
        "missing-11": "Raise the stop value; range stops before it.",
        "extra-14": "Choose a stop that excludes the next step.",
      },
      success: "You shaped the trail instead of walking every number.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 14,
    slug: "keep-a-running-total",
    unitId: 3,
    kind: "lesson",
    title: "Keep a Running Total",
    objective: "Accumulate a sum inside a loop.",
    permittedThroughLevel: 13,
    introducedConcepts: [],
    lesson: {
      what: "An accumulator starts with a neutral value, such as zero, and updates once per loop. After the loop it holds the combined result.",
      why: "Totals, counts, and scores all use this pattern.",
      example: {
        code: "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)",
        stdout: "6",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print the sum of every whole number from 1 through the supplied stop value.",
      constraints: [
        "Require zero initialization, a `For`, `range`, `total += ...`, and print after the loop.",
        "Visible `4` -> `10`; hidden `1` -> `1` and `6` -> `21`.",
      ],
      starter: {
        kind: "inline",
        code: "stop = int(input())\ntotal = 0\n\n# Add every number from 1 through stop.\n# Print total after the loop.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-14",
      hints: [
        "Start total at zero before the loop.",
        "Use a range that includes stop.",
        "Inside the loop, add the current number with `total += number`.",
      ],
      feedback: {
        "printing-each-partial-total":
          "The mission asks for only the final total, after the loop.",
        "range-excludes-stop": "Use `stop + 1` as the range stop.",
      },
      success: "The running total reached the right camp.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 15,
    slug: "countdown-cache",
    unitId: 3,
    kind: "checkpoint",
    title: "Checkpoint: Countdown Cache",
    objective:
      "Use both while and for loops, a shaped range, and an accumulator in one script.",
    permittedThroughLevel: 13,
    introducedConcepts: [],
    lesson: {
      what: "Different loops solve different kinds of repetition. A while loop can change state toward a stop condition, while a for loop can visit a planned numeric sequence.",
      why: "Choosing and combining loop patterns is a core programming skill.",
      example: {
        code: 'fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1\nchecked = 0\nfor item in range(3):\n    checked += 1\nprint(f"Checked: {checked}")',
        stdout: "2\n1\nChecked: 3",
        explanation:
          "It shows two loop roles without solving the checkpoint's sum.",
      },
    },
    challenge: {
      brief: "Print the countdown, then one line formatted `Total: SUM`.",
      constraints: [
        "Require `While`, decrement, `For`, `range`, and an additive accumulator.",
        "Visible `4` -> `4\n3\n2\n1\nTotal: 10`; hidden `2` -> `2\n1\nTotal: 3` and `5` -> `5\n4\n3\n2\n1\nTotal: 15`.",
      ],
      starter: {
        kind: "inline",
        code: "start = int(input())\ncount = start\ntotal = 0\n\n# First count down from start to 1 with while.\n# Then sum 1 through start with for.\n# Finally print Total: VALUE",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-15",
      hints: [
        "Keep `start` unchanged and use `count` for the countdown.",
        "After the while loop, use a range from 1 through start.",
        "The last line is an f-string using `total`.",
      ],
      feedback: {
        "sum-is-zero": "The for loop must add each range value to total.",
        "sum-uses-changed-count": "Preserve the original input in `start`.",
      },
      success: "Two loop styles, one complete expedition.",
    },
    reward: { xp: 30, badgeId: "Loop Ranger" },
    estimatedMinutes: 15,
  },
];

export default levels;
