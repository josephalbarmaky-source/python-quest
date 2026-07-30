/**
 * The staged version-two registry deliberately stays separate from the live
 * course until the complete catalog can be activated in one transaction.
 * Unit modules are added here explicitly as they are authored.
 */
import unit01Levels from "./units/unit-01-first-commands.js";
import { validations as unit01Validations } from "./validations/unit-01.js";
import unit02Levels from "./units/unit-02-names-and-messages.js";
import { validations as unit02Validations } from "./validations/unit-02.js";
import unit03Levels from "./units/unit-03-decisions.js";
import unit04Levels from "./units/unit-04-repetition.js";
import unit05Levels from "./units/unit-05-lists.js";
import unit06Levels from "./units/unit-06-dictionaries.js";
import unit07Levels from "./units/unit-07-collection-shapes.js";
import unit08Levels from "./units/unit-08-functions.js";
import unit09Levels from "./units/unit-09-errors-and-safe-values.js";
import unit10Levels from "./units/unit-10-text-files.js";
import unit11Levels from "./units/unit-11-math-and-random.js";
import unit12Levels from "./units/unit-12-selective-imports.js";
import unit13Levels from "./units/unit-13-classes-and-objects.js";
import unit14Levels from "./units/unit-14-methods-and-state.js";
import unit15Levels from "./units/unit-15-final-expedition.js";
import { revisedLearnerContent } from "./revised-learner-content.js";
import { validations as unit03Validations } from "./validations/unit-03.js";
import { validations as unit04Validations } from "./validations/unit-04.js";
import { validations as unit05Validations } from "./validations/unit-05.js";
import { validations as unit06Validations } from "./validations/unit-06.js";
import { validations as unit07Validations } from "./validations/unit-07.js";
import { validations as unit08Validations } from "./validations/unit-08.js";
import { validations as unit09Validations } from "./validations/unit-09.js";
import { validations as unit10Validations } from "./validations/unit-10.js";
import { validations as unit11Validations } from "./validations/unit-11.js";
import { validations as unit12Validations } from "./validations/unit-12.js";
import { validations as unit13Validations } from "./validations/unit-13.js";
import { validations as unit14Validations } from "./validations/unit-14.js";
import { validations as unit15Validations } from "./validations/unit-15.js";

const UNIT_LEVELS = Object.freeze([
  unit01Levels,
  unit02Levels,
  unit03Levels,
  unit04Levels,
  unit05Levels,
  unit06Levels,
  unit07Levels,
  unit08Levels,
  unit09Levels,
  unit10Levels,
  unit11Levels,
  unit12Levels,
  unit13Levels,
  unit14Levels,
  unit15Levels,
]);
const UNIT_VALIDATIONS = Object.freeze([
  unit01Validations,
  unit02Validations,
  unit03Validations,
  unit04Validations,
  unit05Validations,
  unit06Validations,
  unit07Validations,
  unit08Validations,
  unit09Validations,
  unit10Validations,
  unit11Validations,
  unit12Validations,
  unit13Validations,
  unit14Validations,
  unit15Validations,
]);

const contentByLevelId = new Map(
  revisedLearnerContent.map((content) => [content.id, content]),
);

// A few source starters are deliberately incomplete in a way that the sandbox
// classifies as a syntax, capability, or runtime failure. Keep their learner
// intent while making the next edit gradeable with the existing progression.
const STARTER_COMPATIBILITY_REPLACEMENTS = Object.freeze({
  11: 'name = input("What is your name? ")\nprint("change me")',
  12: 'name = input("What is your name? ")\nrole = "navigator"\ncamp = "Pine"\nprint("change me")',
  13: 'tokens = int(input("How many trail tokens? "))\nprint(tokens)',
  14: 'word = input("Which trail word? ")\nprint(word)',
  15: 'age = int(input("How old are you? "))\nprint(age)',
  16: 'ready = input("Are you ready? ")\n# Add an if / else decision here.',
  17: 'score = int(input("What is your score? "))\n# Add if, elif, and else branches.',
  18: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\n# Classify this visitor with if / elif / else.',
  39: 'tags = {"river", "forest"}\nprint("river" not in tags)',
  43: 'def signal():\n    print("not ready")\n\nsignal()',
  44: 'def greet(name):\n    print(f"Hello, {name}!")\n\ngreet("Mia")',
  45: "def add(left, right):\n    print(left + right)\n\n# Call add with two numbers.",
  46: "def double(number):\n    return number\n\nprint(double(4))",
  47: 'def badge(name, role="guide"):\n    print(f"{name}: {role}")\n\nbadge("Mia")',
  48: 'def analyze(route):\n    return f"Stops: {len(route) - 1}"\n\nprint(analyze(["north", "east", "south"]))',
  49: "number = 4\nprint(number + 0)",
  50: 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("")',
  51: 'text = "map"\ntry:\n    print(int(text))\nexcept ValueError:\n    print("")',
  52: 'def safe_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 1\n\nprint(safe_number("map"))',
  54: "def safe_average(total, count):\n    if count == 0:\n        return 0\n    return total / count\n\nprint(safe_average(10, 0))",
  55: 'with open("note.txt", "w") as file:\n    file.write("ready")\nprint("not saved")',
  56: 'with open("note.txt", "w") as file:\n    file.write("wrong")\nprint("not written")',
  57: 'with open("note.txt", "w") as file:\n    file.write("rope")',
  59: "# Write rope and map, reopen the file, and loop through its lines.",
  70: "from statistics import mean\nimport math\n\ndef planned(items):\n    return 0\n\nprint(planned([2, 3, 4]))",
  74: 'class Explorer:\n    label = "not ready"\n\nprint(Explorer.label)',
  75: 'class Explorer:\n    def __init__(self):\n        print("not ready")\n\nExplorer()',
  76: 'class Explorer:\n    def __init__(self, name):\n        self.name = "Ari"\n\nscout = Explorer("Mia")\nprint(scout.name)',
  78: 'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n\nscout = Explorer("Mia", "guide")\nprint(f"{scout.name}: {scout.role}")',
  79: 'class Explorer:\n    def signal(self):\n        return "not ready"\n\nprint(Explorer().signal())',
  80: 'class Explorer:\n    def greet(self, name):\n        return "Hi"\n\nprint(Explorer().greet("Mia"))',
  81: 'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def label(self):\n        return "Ari"\n\nprint(Explorer("Mia").label())',
  82: "class Pack:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 2\n\npack = Pack()\npack.add()\nprint(pack.count)",
  84: 'class QuestPack:\n    def __init__(self):\n        self.items = []\n\n    def add(self, item):\n        return item\n\n    def total(self):\n        return 0\n\npack = QuestPack()\npack.add("rope")\nprint(pack.total())',
  85: 'def parse_quantity(text):\n    return 0\n\nprint(parse_quantity("3"))',
});

const EXAMPLE_COMPATIBILITY_REPLACEMENTS = Object.freeze({
  11: {
    code: '# Imagine the user types "Ari"\nname = input("What is your name? ")\nprint(f"Hello, {name}")',
  },
  12: {
    code: 'name = input("What is your name? ")\nrole = "navigator"\ncamp = "Pine"\nprint(f"{name} is the {role} at {camp}")',
  },
  13: {
    code: 'steps = int(input("How many trail steps? "))\nprint(steps + 1)',
  },
  14: {
    code: 'word = input("Which trail word? ")\nprint(word == "map")',
    stdout: "True",
  },
  15: {
    code: 'age = int(input("How old are you? "))\nprint(age >= 18)',
    stdout: "True",
  },
  16: {
    code: 'ready = input("Are you ready? ")\nif ready == "yes":\n    print("Go")\nelse:\n    print("Wait")',
  },
  17: {
    code: 'score = int(input("What is your score? "))\nif score < 5:\n    print("low")\nelif score < 10:\n    print("middle")\nelse:\n    print("high")',
  },
  18: {
    code: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\nif age < 13:\n    print(f"{name}: apprentice")\nelif age < 18:\n    print(f"{name}: scout")\nelse:\n    print(f"{name}: explorer")',
  },
  51: {
    code: 'text = "map"\ntry:\n    print(int(text))\nexcept ValueError:\n    print("not a number")',
  },
  64: { code: "import math\nprint(math.ceil(9 / 2))" },
  59: { stdout: "rope\n\nmap\n" },
});

function revisedStarter(level, content) {
  const replacement = STARTER_COMPATIBILITY_REPLACEMENTS[level.id];
  if (level.challenge.starter.kind === "carry-forward") {
    return {
      ...level.challenge.starter,
      append: `\n${replacement ?? content.challenge.starter}`,
    };
  }
  return {
    ...level.challenge.starter,
    code: replacement ?? content.challenge.starter,
  };
}

function withRevisedLearnerContent(level) {
  const content = contentByLevelId.get(level.id);
  if (!content) {
    throw new Error(`missing revised learner content for level ${level.id}`);
  }
  return {
    ...level,
    title: content.title,
    objective: content.objective,
    lesson: {
      ...content.lesson,
      example: {
        ...content.lesson.example,
        ...EXAMPLE_COMPATIBILITY_REPLACEMENTS[level.id],
      },
    },
    challenge: {
      ...level.challenge,
      brief: content.challenge.brief,
      successCriteria: content.challenge.successCriteria,
      starter: revisedStarter(level, content),
      hints: content.challenge.hints,
      success: content.challenge.success,
    },
  };
}

export const baseLevels = Object.freeze(UNIT_LEVELS.flat());
export const baseValidations = Object.freeze(UNIT_VALIDATIONS.flat());
export const levels = Object.freeze(baseLevels.map(withRevisedLearnerContent));
export const validations = baseValidations;

export default Object.freeze({ levels, validations });
