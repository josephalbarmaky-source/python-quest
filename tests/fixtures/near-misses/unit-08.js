export const nearMisses = [
  {
    levelId: 36,
    code: "import math\n\nprint(9.0)",
    expectedFailure: "hard-coded-sqrt",
    probe: { expectedStdout: "9.0", requiredCall: "math.sqrt(81)" },
  },
  {
    levelId: 37,
    code: "import math\n\ndef tiles_needed(area, per_box):\n    return round(area / per_box)\n\nprint(tiles_needed(10, 4))",
    expectedFailure: "normal-rounding",
    probe: { args: [1, 6], expectedReturn: 1, actualReturn: 0 },
  },
  {
    levelId: 38,
    code: "import random\n\nrandom.seed(4)\n\ndef roll(seed_value):\n    return random.randint(1, 6)\n\nprint(roll(4))",
    expectedFailure: "seed-outside-function",
    probe: { args: [1], expectedReference: "seededRandint", actualSeedScope: "module" },
  },
  {
    levelId: 39,
    code: "from statistics import mean\n\ndef average_score(values):\n    return mean(values)\n\nprint(average_score([3, 6, 9]))",
    expectedFailure: "missing-average-alias",
    probe: { expectedImport: "from statistics import mean as average", actualName: "mean" },
  },
  {
    levelId: 40,
    code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    random.seed(seed)\n    index = random.randint(0, len(values) - 1)\n    return (mean(values), values[index])\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
    expectedFailure: "checkpoint-raw-mean",
    probe: { args: [[1, 1, 8], 2], expectedReference: "ceilMeanAndSeededIndex", actualFirstValue: 10 / 3 },
  },
  {
    levelId: 40,
    code: "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    rounded_average = math.ceil(mean(values))\n    index = random.randint(0, len(values) - 1)\n    return (rounded_average, values[index])\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])",
    expectedFailure: "checkpoint-unseeded-index",
    probe: { args: [[4, 6], 9], expectedReference: "ceilMeanAndSeededIndex", seedCall: false },
  },
];
