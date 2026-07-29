export const nearMisses = [
  {
    levelId: 46,
    code: "def parse_quantity(text):\n    try:\n        q = int(text)\n    except ValueError:\n        return 0\n\n    if q < 1:\n        return q\n\n    return q",
    caseId: "negative-quantity-accepted",

    expectedFailure: "hidden_mismatch",
    probe: {
      expected: "positive-rejecting compare against 1",
      actual: "q < 1 returns a negative quantity unchanged",
    },
  },
  {
    levelId: 47,
    code: "class QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total",
    caseId: "parser-deletion",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "parse_quantity function still defined",
      actual: 'level calls parse_quantity("3") without parser',
    },
  },
  {
    levelId: 47,
    code: "def parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n\nshared_inventory = {}\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = shared_inventory\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n",
    caseId: "class-state-replaced",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "instance inventory created in __init__",
      actual: "class-level inventory shared across instances",
    },
  },
  {
    levelId: 48,
    code: "def parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return entries\n",
    caseId: "loader-mutates-input",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "input entries unchanged",
      actual: "returns or mutates the entries list",
    },
  },
  {
    levelId: 48,
    code: "def parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity >= 0:\n            pack.add(name, quantity)\n    return pack\n",
    caseId: "invalid-row-insertion",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "add only when parsed quantity > 0",
      actual: "adds non-positive rows",
    },
  },
  {
    levelId: 49,
    code: 'import math\n\ndef parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}")\n',
    caseId: "report-missing-final-newline",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "every write ends with \\n",
      actual: "Days line missing newline",
    },
  },
  {
    levelId: 50,
    code: 'def parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    pack = QuestPack()\n    load_entries(pack, entries)\n    total = pack.total()\n    if total <= 0:\n        with open(filename, "w") as file:\n            return "Quest Pack\\nTotal: 0\\nDays: 0"\n    return total\n',
    caseId: "main-reimplemented",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "use provided load_entries/save_report helpers",
      actual: "returns from ad-hoc total logic",
    },
  },
  {
    levelId: 50,
    code: 'import math\n\ndef parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    pack = QuestPack()\n    pack = load_entries(pack, entries)\n    save_report(pack, filename)\n    save_report(pack, filename)\n    with open(filename) as file:\n        return file.read().strip()\n',
    caseId: "wrong-helper-order",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "load_entries called before save_report",
      actual: "calling save helper twice before validation",
    },
  },
  {
    levelId: 50,
    code: 'def parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    pack = QuestPack()\n    pack = load_entries(pack, entries)\n    save_report(pack, filename)\n    return ""\n',
    caseId: "final-empty-entries",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "return report text",
      actual: "return empty string when entries valid",
    },
  },
  {
    levelId: 50,
    code: 'def parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    return load_entries(QuestPack(), entries)\n',
    caseId: "final-all-invalid",

    expectedFailure: "missing_requirement",
    probe: {
      expected: "read back report file content",
      actual: "returns helper objects or pack instance",
    },
  },
  {
    levelId: 50,
    code: 'import math\n\ndef parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nclass QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {pack.total()}\\n")\n        file.write(f"Days: {math.ceil(pack.total() / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    pack = QuestPack()\n    load_entries(pack, entries)\n    save_report(pack, filename)\n    with open(filename) as file:\n        return file.read()\n',
    caseId: "final-repeat-without-restate",

    expectedFailure: "visible_mismatch",
    probe: {
      expected: "single reusable main path",
      actual: "additional main_repeat helper duplicates logic",
    },
  },
];
