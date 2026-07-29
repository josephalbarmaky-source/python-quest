const levels = [
  {
    id: 41,
    slug: "make-a-class",
    unitId: 9,
    kind: "lesson",
    title: "Make a Class",
    objective: "Define a class and create an instance.",
    permittedThroughLevel: 41,
    introducedConcepts: ["C_CLASS"],
    lesson: {
      what: "A class describes a kind of object. Calling the class creates an instance that follows that description.",
      why: "Classes group related data and behavior under one model.",
      example: {
        code: 'class Camp:\n    pass\n\ncamp = Camp()\nprint("created")',
        stdout: "created",
        explanation:
          "It shows that defining a class and instantiating it are separate actions.",
      },
    },
    challenge: {
      brief:
        "Define Beacon, instantiate it into beacon, and keep the exact output.",
      constraints: [
        "Require ClassDef Beacon and one call Beacon().",
        "Define one top-level line that creates the object as beacon. No other output than Beacon ready.",
      ],
      starter: {
        kind: "inline",
        code: '# Define an empty Beacon class.\n\n# Create one Beacon and store it in beacon.\nprint("Beacon ready")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-41",
      hints: [
        "An empty class body can contain `pass`.",
        "Create an object by calling the class name.",
        "Store the instance with `beacon = Beacon()`.",
      ],
      feedback: {
        "class-name-case":
          "Class names are case-sensitive; use `Beacon` exactly.",
        "class-not-called": "Call the class to create an instance.",
      },
      success: "The workshop produced its first object.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 42,
    slug: "initialize-attributes",
    unitId: 9,
    kind: "lesson",
    title: "Initialize Attributes",
    objective: "Store constructor data on self in __init__.",
    permittedThroughLevel: 42,
    introducedConcepts: ["C_INIT", "C_SELF", "C_PUBLIC_ATTRIBUTE"],
    lesson: {
      what: "`__init__` runs when an instance is created. Assigning `self.name = name` stores data on that particular object.",
      why: "Attributes let different instances carry different state.",
      example: {
        code: 'class Camp:\n    def __init__(self, name):\n        self.name = name\n\ncamp = Camp("Pine")\nprint(camp.name)',
        stdout: "Pine",
        explanation:
          "The example shows constructor input surviving as instance state.",
      },
    },
    challenge: {
      brief: "Initialize the `name` attribute.",
      constraints: [
        "Require __init__(self, name).",
        "Assign self.name from parameter `name`.",
        "Visible `Mira`; hidden `Ada` and `Sol` expose matching names.",
      ],
      starter: {
        kind: "inline",
        code: 'class Explorer:\n    def __init__(self, name):\n        # Store name on this object.\n        pass\n\nexplorer = Explorer("Mira")\nprint(explorer.name)',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-42",
      hints: [
        "`self` is the instance being initialized.",
        "Create an attribute with a dot.",
        "The assignment is `self.name = name`.",
      ],
      feedback: {
        "constructor-local-variable":
          "Store the value on `self` so it remains after initialization.",
        "missing-self": "Instance methods receive `self` first.",
      },
      success: "Each explorer can now carry a different name.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 43,
    slug: "add-methods",
    unitId: 9,
    kind: "lesson",
    title: "Add Methods",
    objective:
      "Define an instance method that reads object state and returns a value.",
    permittedThroughLevel: 43,
    introducedConcepts: ["C_INSTANCE_METHOD"],
    lesson: {
      what: "A method is a function defined inside a class. It receives `self`, so it can use that instance's attributes.",
      why: "Methods keep behavior next to the data it uses.",
      example: {
        code: 'class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return f"Lamp: {self.color}"\n\nprint(Lamp("blue").label())',
        stdout: "Lamp: blue",
        explanation: "It shows a method reading its own instance.",
      },
    },
    challenge: {
      brief: "Return the introduction from the method.",
      constraints: [
        "Require method introduce(self).",
        "Read `self.name` inside the method.",
        'Return f-string `f"I am {self.name}"`.',
      ],
      starter: {
        kind: "inline",
        code: 'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        # Return I am NAME\n        pass\n\nexplorer = Explorer("Mira")\nprint(explorer.introduce())',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-43",
      hints: [
        "Read the existing attribute through self.",
        "This method returns text instead of printing.",
        'Return `f"I am {self.name}"`.',
      ],
      feedback: {
        "return-from-local-name":
          "The name belongs to the object; read `self.name`.",
        "class-method-call": "Call it on an instance such as `explorer`.",
      },
      success: "The object can now speak from its own state.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 44,
    slug: "change-object-state",
    unitId: 9,
    kind: "lesson",
    title: "Change Object State",
    objective: "Update an attribute in one method and read it through another.",
    permittedThroughLevel: 44,
    introducedConcepts: ["C_ATTRIBUTE_AUG_ASSIGN"],
    lesson: {
      what: "A method can change attributes on `self`. Later method calls see the updated state on that same instance.",
      why: "Stateful objects model counters, players, inventories, and other things that change.",
      example: {
        code: "class Lamp:\n    def __init__(self):\n        self.fuel = 0\n\n    def refill(self, amount):\n        self.fuel += amount\n\nlamp = Lamp()\nlamp.refill(4)\nprint(lamp.fuel)",
        stdout: "4",
        explanation:
          "It shows a method changing state that a later read can observe.",
      },
    },
    challenge: {
      brief: "Make the methods update and return state.",
      constraints: [
        "Use augmented assignment on `self.count` with `amount`.",
        "Return `self.count` in total().",
        "Visible 5; hidden `[1] -> 1`, `[4,6] -> 10`, and independent instances remain independent.",
      ],
      starter: {
        kind: "inline",
        code: "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self, amount):\n        # Increase count by amount.\n        pass\n\n    def total(self):\n        # Return count.\n        pass\n\ncounter = Counter()\ncounter.add(2)\ncounter.add(3)\nprint(counter.total())",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-44",
      hints: [
        "Change the attribute, not a local variable.",
        "The add method uses the incoming amount.",
        "Use `self.count += amount`, then return `self.count` in total().",
      ],
      feedback: {
        "shared-state-counter": "Initialize and update state on `self`.",
        "returning-func": "Return the value so callers can use it.",
      },
      success: "The counter remembers every update.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 45,
    slug: "checkpoint-quest-pack-class",
    unitId: 9,
    kind: "checkpoint",
    title: "Checkpoint: Quest Pack Class",
    objective:
      "Build a class backed by a dictionary, with methods that update and summarize state.",
    permittedThroughLevel: 44,
    introducedConcepts: [],
    lesson: {
      what: "A practical class owns its data, exposes clear methods, and keeps repeated update logic in one place.",
      why: "This is the core model for the final project.",
      example: {
        code: 'class Scoreboard:\n    def __init__(self):\n        self.scores = {}\n\n    def add(self, name, score):\n        self.scores[name] = score\n\nboard = Scoreboard()\nboard.add("Ada", 4)\nprint(board.scores["Ada"])',
        stdout: "4",
        explanation:
          "It models dictionary state without solving duplicate accumulation or total.",
      },
    },
    challenge: {
      brief: "Complete all three methods.",
      constraints: [
        "Initialize self.inventory as an instance dictionary.",
        "If item already exists, add to existing total.",
        "Loop over keys and lookup values for total().",
      ],
      starter: {
        kind: "inline",
        code: 'class QuestPack:\n    def __init__(self):\n        # Start an empty inventory dictionary.\n        pass\n\n    def add(self, item, quantity):\n        # Add a new item or increase its existing quantity.\n        pass\n\n    def total(self):\n        # Return the sum of all quantities by looping over item keys.\n        pass\n\npack = QuestPack()\npack.add("water", 2)\npack.add("rope", 1)\npack.add("water", 3)\nprint(pack.inventory["water"])\nprint(pack.total())',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-45",
      hints: [
        "Create `{}` in __init__.",
        "In add, check whether item is already a key before assigning or increasing.",
        "In total, start at zero, loop over self.inventory, and add self.inventory[item].",
      ],
      feedback: {
        "duplicate-replace": "Existing items must increase, not restart.",
        "class-level-inventory":
          "Create a new dictionary on each `self` inside __init__().",
      },
      success: "The QuestPack model is ready for the final expedition.",
    },
    reward: { xp: 30, badgeId: "Object Builder" },
    estimatedMinutes: 15,
  },
];

export default levels;
