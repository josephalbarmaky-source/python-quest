export const nearMisses = [
  {
    levelId: 41,
    code: 'class Beacon:\n    pass\n\nbeacon = Beacon\nprint("Beacon ready")',
    caseId: "assigning-class-not-instance",

    expectedFailure: "missing_requirement",
    probe: {
      expectedCall: "Beacon()",
      actualPattern: "Beacon",
    },
  },
  {
    levelId: 42,
    code: 'class Explorer:\n    def __init__(self, name):\n        name = name\n\nexplorer = Explorer("Mira")\nprint(explorer.name)',
    caseId: "local-constructor-variable",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "self.name = name",
      actual: "name = name",
    },
  },
  {
    levelId: 43,
    code: 'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return "I am Mira"\n\nexplorer = Explorer("Mira")\nprint(explorer.introduce())',
    caseId: "hard-coded-introduction",

    expectedFailure: "hidden_mismatch",
    probe: {
      expected: "dynamic self.name",
      actual: "hard-coded string",
    },
  },
  {
    levelId: 44,
    code: "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self, amount):\n        self.count = amount\n\n    def total(self):\n        return self.count\n\n\ncounter = Counter()\ncounter.add(1)\ncounter.add(3)\nprint(counter.total())",
    caseId: "shared-global-count",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "self.count += amount",
      actual: "global count",
    },
  },
  {
    levelId: 45,
    code: 'class QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\npack = QuestPack()\npack.add("water", 2)\npack.add("water", 3)\npack.add("rope", 1)\nprint(pack.inventory["water"])\nprint(pack.total())',
    caseId: "duplicate-replacement",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "increment if key exists",
      actual: "replace value",
    },
  },
  {
    levelId: 45,
    code: 'class QuestPack:\n    inventory = {}\n\n    def __init__(self):\n        pass\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\npack = QuestPack()\npack.add("water", 2)\npack.add("water", 3)\nprint(pack.inventory["water"])\nprint(pack.total())',
    caseId: "class-level-inventory",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "self.inventory = {}",
      actual: "class-level inventory shared",
    },
  },
  {
    levelId: 45,
    code: 'class QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] = quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\npack = QuestPack()\npack.add("water", 2)\npack.add("water", 3)\nprint(pack.inventory["water"])\nprint(pack.total())',
    caseId: "duplicate-replace",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "increment existing quantity",
      actual: "replace when key exists",
    },
  },
];
