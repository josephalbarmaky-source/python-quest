const levels = [
  {
    id: 36,
    slug: "import-a-module",
    unitId: 8,
    kind: "lesson",
    title: "Import a Module",
    objective:
      "Import `math` and call a function through its module namespace.",
    permittedThroughLevel: 36,
    introducedConcepts: ["C_MATH_SQRT"],
    lesson: {
      what: "A module groups reusable tools under a name. `import math` makes its functions available as `math.function()`.",
      why: "Imports let programs reuse trusted library code.",
      example: {
        code: "import math\nprint(math.sqrt(49))",
        stdout: "7.0",
        explanation:
          "It shows a module-qualified call with data different from the mission.",
      },
    },
    challenge: {
      brief: "Use `math.sqrt`, not arithmetic or a literal answer.",
      constraints: [
        "Require `Import` of `math` and `math.sqrt(81)`.",
        "Stdout is `9.0`. Other modules remain disallowed.",
      ],
      starter: {
        kind: "inline",
        code: "# Import math, then print the square root of 81.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-36",
      hints: [
        "The import line comes first.",
        "Call the function through the module name.",
        "Use `print(math.sqrt(81))` after importing.",
      ],
      feedback: {
        "calling-sqrt-alone":
          "A normal module import keeps the `math.` prefix.",
        "hard-coded-9": "Use the module function requested.",
      },
      success: "The first library tool is online.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 37,
    slug: "math-toolkit",
    unitId: 8,
    kind: "lesson",
    title: "Math Toolkit",
    objective: "Use `math.ceil` inside a reusable function.",
    permittedThroughLevel: 37,
    introducedConcepts: ["C_MATH_CEIL"],
    lesson: {
      what: "`math.ceil(number)` rounds upward to the next whole number, unless the number is already whole.",
      why: "Rounding up is useful when partial boxes, trips, or days still require a whole unit.",
      example: {
        code: "import math\nprint(math.ceil(7 / 3))",
        stdout: "3",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Divide area by per-box capacity and round up.",
      constraints: [
        "Require `math.ceil` using both parameters.",
        "Visible `3`; hidden `(8, 4) -> 2`, `(1, 6) -> 1`, and `(13, 5) -> 3`.",
      ],
      starter: {
        kind: "inline",
        code: "import math\n\ndef tiles_needed(area, per_box):\n    # Return the number of whole boxes needed.\n    pass\n\nprint(tiles_needed(10, 4))",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-37",
      hints: [
        "First calculate `area / per_box`.",
        "Pass that result to `math.ceil`.",
        "Return the call rather than printing inside the function.",
      ],
      feedback: {
        "normal-rounding":
          "A partly filled box still counts, so always round upward.",
        "hard-coded-divisor": "Use the `per_box` parameter.",
      },
      success: "The math toolkit packed exactly enough boxes.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 38,
    slug: "predictable-randomness",
    unitId: 8,
    kind: "lesson",
    title: "Predictable Randomness",
    objective: "Seed `random` and generate a reproducible integer.",
    permittedThroughLevel: 38,
    introducedConcepts: ["C_RANDOM"],
    lesson: {
      what: "The `random` module produces pseudo-random values. Setting the same seed resets it to the same sequence, which makes behavior testable.",
      why: "Games use randomness, while tests need repeatable results.",
      example: {
        code: "import random\nrandom.seed(2)\nprint(random.randint(1, 3))",
        stdout: "1",
        explanation:
          "It shows that the same seed and bounds reproduce the same roll.",
      },
    },
    challenge: {
      brief: "Implement the deterministic six-sided roll.",
      constraints: [
        "Require `random.seed(seed_value)` before `random.randint(1, 6)` and return the generated value.",
        "Visible seed `4` -> `2`; hidden seeds `1` and `9` compare against trusted `random.Random(seed).randint(1, 6)` references.",
      ],
      starter: {
        kind: "inline",
        code: "import random\n\ndef roll(seed_value):\n    # Seed random, then return an integer from 1 through 6.\n    pass\n\nprint(roll(4))",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-38",
      hints: [
        "Set the seed inside the function.",
        "`randint` includes both endpoints.",
        "Return `random.randint(1, 6)` after seeding.",
      ],
      feedback: {
        "seed-outside-function":
          "Each call must be reproducible from its argument.",
        "returning-seed": "Return the generated integer.",
      },
      success: "The die is random enough to play and stable enough to test.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 39,
    slug: "selective-imports-and-aliases",
    unitId: 8,
    kind: "lesson",
    title: "Selective Imports and Aliases",
    objective:
      "Import `statistics.mean` with an alias and use it in a function.",
    permittedThroughLevel: 39,
    introducedConcepts: ["C_STATISTICS_MEAN"],
    lesson: {
      what: "`from module import name as alias` brings in one tool under a chosen local name. The module prefix is no longer used for that tool.",
      why: "Selective imports can make focused code concise and readable.",
      example: {
        code: "from statistics import mean as center\nprint(center([2, 4]))",
        stdout: "3",
        explanation:
          "It shows that the alias, rather than the module prefix, is used at the call site.",
      },
    },
    challenge: {
      brief:
        "Use the exact alias `average` and return the mean of any numeric list.",
      constraints: [
        "Require `ImportFrom statistics`, alias `mean -> average`, and `average(values)` in the return path.",
        "Visible `6`; hidden `[2, 4] -> 3`, `[10] -> 10`, and `[1, 2, 6] -> 3`.",
      ],
      starter: {
        kind: "inline",
        code: "# Import mean from statistics as average.\n\ndef average_score(values):\n    # Return average(values).\n    pass\n\nprint(average_score([3, 6, 9]))",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-39",
      hints: [
        "The import line includes both `from` and `as`.",
        "Call `average`, not `statistics.mean`.",
        "Return `average(values)` from the function.",
      ],
      feedback: {
        "missing-alias": "The mission requires the local name `average`.",
        "hard-coded-6": "Hidden lists differ; use the parameter.",
      },
      success: "The imported tool now has a clear local name.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 40,
    slug: "mission-forecast",
    unitId: 8,
    kind: "checkpoint",
    title: "Checkpoint: Mission Forecast",
    objective:
      "Combine full module imports, a selective import, math, deterministic random, and a returned tuple.",
    permittedThroughLevel: 39,
    introducedConcepts: [],
    lesson: {
      what: "Modules can work together inside your own function: one summarizes data, one rounds it, and one makes a reproducible choice.",
      why: "Library composition solves larger tasks without reinventing every tool.",
      example: {
        code: "import math\nimport random\nfrom statistics import mean\nrandom.seed(2)\naverage = math.ceil(mean([1, 4]))\nindex = random.randint(0, 1)\nprint(average)\nprint(index)",
        stdout: "3\n0",
        explanation:
          "It composes the three known module tools with data different from the checkpoint.",
      },
    },
    challenge: {
      brief: "Complete the mission forecast.",
      constraints: [
        "Require all three declared imports, `random.seed(seed)`, `math.ceil(mean(values))`, `random.randint(0, len(values) - 1)`, indexed value lookup, and tuple return.",
        "Visible -> `6\n2`. Hidden cases compare both tuple parts to the trusted `ceilMeanAndSeededIndex` reference for `([1, 1, 8], 2)` and `([4, 6], 9)`.",
      ],
      starter: {
        kind: "inline",
        code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    # Seed random.\n    # Round mean(values) upward.\n    # Use randint to choose a valid index, then read that value.\n    # Return (rounded_average, chosen_value).\n    pass\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-40",
      hints: [
        "Calculate the average and index after seeding.",
        "The rounded average uses `math.ceil(mean(values))`.",
        "Generate an index from 0 through `len(values) - 1`, then return that list value with the average.",
      ],
      feedback: {
        "returning-raw-mean": "The first result must be rounded upward.",
        "random-result-changes":
          "Seed with the function parameter before choosing.",
      },
      success: "Three modules now cooperate inside one reliable forecast.",
    },
    reward: { xp: 30, badgeId: "Module Scout" },
    estimatedMinutes: 15,
  },
];

export default levels;
