export const nearMisses = [
  {
    levelId: 41,
    code: 'class Beacon:\n    pass\n\nbeacon = Beacon\nprint("Beacon ready")',
    expectedFailure: "assigning-class-not-instance",
    probe: {
      expectedCall: "Beacon()",
      actualPattern: "Beacon",
    },
  },
  {
    levelId: 42,
    code: 'class Explorer:\n    def __init__(self, name):\n        name = name\n\nexplorer = Explorer("Mira")\nprint(explorer.name)',
    expectedFailure: "local-constructor-variable",
    probe: {
      expected: "self.name = name",
      actual: "name = name",
    },
  },
  {
    levelId: 43,
    code: 'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return "I am Mira"\n\nexplorer = Explorer("Mira")\nprint(explorer.introduce())',
    expectedFailure: "hard-coded-introduction",
    probe: {
      expected: "dynamic self.name", 
      actual: "hard-coded string",
    },
  },
  {
    levelId: 44,
    code: 'count = 0\n\nclass Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self, amount):\n        global count\n        count += amount\n\n    def total(self):\n        return self.count\n\n\ncounter = Counter()\ncounter.add(1)\ncounter.add(3)\nprint(counter.total())',
    expectedFailure: "shared-global-count",
    probe: {
      expected: "self.count += amount",
      actual: "global count",
    },
  },
  {
    levelId: 45,
    code: 'class QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\npack = QuestPack()\npack.add("water", 2)\npack.add("water", 3)\npack.add("rope", 1)\nprint(pack.inventory["water"])\nprint(pack.total())',
    expectedFailure: "duplicate-replacement",
    probe: {
      expected: "increment if key exists",
      actual: "replace value",
    },
  },
];
