export const nearMisses = [
  {
    levelId: 36,
    code: "import math\n\nprint(9)",
    caseId: "hard-coded-sqrt",

    expectedFailure: "missing_requirement",
    probe: { expectedStdout: "9.0", requiredCall: "math.sqrt(81)" },
  },
  {
    levelId: 37,
    code: "import math\n\ndef tiles_needed(area, per_box):\n    return math.ceil(area / per_box) + 1\n\nprint(tiles_needed(10, 4))",
    caseId: "normal-rounding",

    expectedFailure: "missing_requirement",
    probe: { args: [1, 6], expectedReturn: 1, actualReturn: 0 },
  },
  {
    levelId: 38,
    code: "import random\n\nrandom.seed(4)\n\ndef roll(seed_value):\n    return random.randint(1, 6)\n\nprint(roll(4))",
    caseId: "seed-outside-function",

    expectedFailure: "missing_requirement",
    probe: {
      args: [1],
      expectedReference: "seededRandint",
      actualSeedScope: "module",
    },
  },
  {
    levelId: 39,
    code: "from statistics import mean\n\ndef average_score(values):\n    return mean(values)\n\nprint(average_score([3, 6, 9]))",
    caseId: "missing-average-alias",

    expectedFailure: "missing_requirement",
    probe: {
      expectedImport: "from statistics import mean as average",
      actualName: "mean",
    },
  },
  {
    levelId: 40,
    code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    random.seed(seed)\n    index = random.randint(0, len(values) - 1)\n    return (mean(values), values[index])\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
    caseId: "checkpoint-raw-mean",

    expectedFailure: "missing_requirement",
    probe: {
      args: [[1, 1, 8], 2],
      expectedReference: "ceilMeanAndSeededIndex",
      actualFirstValue: 10 / 3,
    },
  },
  {
    levelId: 40,
    code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    rounded_average = math.ceil(mean(values))\n    index = random.randint(0, len(values) - 1)\n    return (rounded_average, values[index])\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
    caseId: "checkpoint-unseeded-index",

    expectedFailure: "missing_requirement",
    probe: {
      args: [[4, 6], 9],
      expectedReference: "ceilMeanAndSeededIndex",
      seedCall: false,
    },
  },
  {
    levelId: 40,
    code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    index = random.randint(0, len(values) - 1)\n    random.seed(seed)\n    rounded_average = mean(values)\n    return (rounded_average, values[index])\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
    caseId: "returning-raw-mean",

    expectedFailure: "missing_requirement",
    probe: {
      args: [[1, 1, 8], 2],
      expectedReference: "ceilMeanAndSeededIndex",
      actualFirstValue: 10 / 3,
    },
  },
];
