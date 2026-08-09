import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(
  root,
  "docs/curriculum/python-quest-revised-beginner-curriculum.md",
);
const outputPath = resolve(
  root,
  "src/curriculum/v2/revised-learner-content.js",
);
const mappingPath = resolve(
  root,
  "docs/curriculum/python-quest-source-mapping.md",
);

const COMPATIBILITY_NOTES = Object.freeze({
  7: "The variable introduction now includes one update, preserving the former Level 8 reassignment practice while keeping stable IDs.",
  8: "This level now introduces type(value) and str(value) together as an inspect-then-convert bridge.",
  10: "This level now introduces upper() and lower(); the former multi-value f-string depth remains in the Level 12 checkpoint.",
  11: "Example and starter use a clear name prompt; the deterministic name fixture is unchanged.",
  12: "Example and starter use a clear name prompt; the deterministic name fixture is unchanged.",
  13: "Example and starter use a clear numeric-token prompt; visible and hidden numeric fixtures are unchanged.",
  14: "Example and starter use a clear trail-word prompt; visible and hidden word fixtures are unchanged.",
  15: "This level now combines ordering comparisons with and/or; authored age-and-pass fixtures cover both operators.",
  16: "Example and starter use a clear readiness prompt; visible and hidden answer fixtures are unchanged.",
  17: "Example and starter use a clear score prompt; visible and hidden numeric fixtures are unchanged.",
  18: "Example and starter use clear name and age prompts; visible and hidden two-answer fixtures are unchanged.",
  22: "The former three-value range lesson is narrowed to the required range(start, stop) bridge; validation, reference solution, fixtures, near misses, and concept policy move together while the level ID and reward remain unchanged.",
  28: "This level adds indexed list replacement before append(); list iteration and the Level 30 checkpoint remain unchanged.",
  39: "Starter uses a permitted membership expression instead of the unavailable Boolean literal.",
  43: "Starter supplies a valid function body and an intentionally wrong output.",
  44: "Starter supplies a valid parameterized function body and an intentionally wrong greeting.",
  45: "Starter removes the source's invalid no-argument call.",
  46: "Starter supplies a valid return statement with an intentionally wrong result.",
  47: "Starter supplies a valid default argument with an intentionally wrong default value.",
  48: "Starter defines the called function so it fails through grading rather than a runtime error.",
  49: "The source's broken example remains intentional; starter is a safe wrong calculation.",
  50: "Starter supplies a valid exception-handler body with an intentionally wrong fallback.",
  51: "Example, starter, validation, and reference use a named conversion value so the handler can be checked precisely.",
  52: "Starter supplies a complete safe-conversion path with an intentionally wrong fallback value.",
  54: "Starter supplies a complete zero guard with an intentionally wrong fallback value.",
  55: "Starter supplies a valid file-write body with an intentionally wrong visible result.",
  56: "Starter supplies a valid file-write body with an intentionally wrong visible result.",
  57: "Starter supplies a valid file-write body while leaving the required output incomplete.",
  59: "Starter avoids an incomplete with-block; expected output preserves the source's doubled line endings after runner normalization.",
  64: "Example and reference use integer division instead of an unavailable float literal while still demonstrating ceil.",
  70: "Starter supplies a complete function body with an intentionally wrong result.",
  74: "Starter uses a valid class attribute instead of pass and prints an intentionally wrong result.",
  75: "Starter supplies a valid __init__ body and an intentionally wrong result.",
  76: "Starter supplies a valid attribute assignment with an intentionally wrong stored value.",
  78: "Starter supplies a valid two-attribute class with an intentionally wrong role.",
  79: "Starter supplies a valid method return with an intentionally wrong result.",
  80: "Starter supplies a valid method return with an intentionally wrong greeting.",
  81: "Starter supplies a valid method return with an intentionally wrong label.",
  82: "Starter supplies a valid state update with an intentionally wrong increment.",
  84: "Starter supplies valid method bodies with an intentionally wrong total.",
  85: "Starter supplies a valid function body with an intentionally wrong parse result.",
  88: "The existing file policy is extended to permit the source's report-writing example and reference solution.",
  89: "The existing file policy is extended to permit the source's final report-writing example and reference solution.",
  90: "Trailcraft adds the focused split(separator) concept and checker policy before later data records require it.",
  99: "Trailcraft adds a local deterministic file-pipeline project without changing the Python runtime.",
  100: "Trailcraft adds the final applied automation checkpoint and preserves the completed Level 89 milestone.",
});

function worked(code, stdout, explanation) {
  return Object.freeze({ code, stdout, explanation });
}

// The supplied curriculum often uses its challenge solution as the worked
// example. The game keeps the teaching idea but uses an independent scenario
// so learners still have to transfer the idea to their own mission.
const EXAMPLE_ADAPTATIONS = Object.freeze({
  7: worked(
    'camp = "Pine"\nprint(camp)\ncamp = "River"\nprint(camp)',
    "Pine\nRiver",
    "The second assignment replaces the first stored camp before the second print.",
  ),
  8: worked(
    "distance = 5\nprint(type(distance))\ntext_distance = str(distance)\nprint(text_distance)",
    "<class 'int'>\n5",
    "type() reports an integer, and str() makes a text copy for the second line.",
  ),
  10: worked(
    'label = "River Camp"\nprint(label.upper())\nprint(label.lower())',
    "RIVER CAMP\nriver camp",
    "Each text method makes a differently cased copy of the same stored label.",
  ),
  11: worked(
    'trail = input("Which trail should we take? ")\nprint(f"Route: {trail}")',
    "Route: east",
    'With the sample answer "east", input() stores that text in trail and the f-string places it after "Route:".',
  ),
  12: worked(
    'visitor = input("Who is visiting? ")\njob = "guide"\ncamp = "River"\nprint(f"{visitor} is the {job} at {camp}")',
    "Ari is the guide at River",
    "The reply and two stored labels are placed into a different welcome message.",
  ),
  14: worked(
    'color = input("Which flag color? ")\nprint(color == "blue")',
    "False",
    'With the sample answer "green", the stored text does not equal "blue", so Python answers False.',
  ),
  15: worked(
    'score = 8\nchecked_in = "yes"\nprint(score >= 5 and checked_in == "yes")\nprint(score < 5 or checked_in != "yes")',
    "True\nFalse",
    "and needs both checks; or needs at least one. Here only the first combined question succeeds.",
  ),
  17: worked(
    'temperature = int(input("What is the temperature? "))\nif temperature < 10:\n    print("cold")\nelif temperature < 20:\n    print("mild")\nelse:\n    print("warm")',
    "mild",
    "With the sample answer 15, the first question is False and the middle question is True.",
  ),
  18: worked(
    'visitor = input("Who is visiting? ")\nsupplies = int(input("How many supplies? "))\nif supplies < 2:\n    print(f"{visitor}: light pack")\nelif supplies < 5:\n    print(f"{visitor}: day pack")\nelse:\n    print(f"{visitor}: expedition pack")',
    "Noa: day pack",
    "With sample answers Noa and 3, the middle boundary selects the day-pack message.",
  ),
  19: worked(
    "distance = 4\ndistance += 3\nprint(distance)",
    "7",
    "The shortcut adds 3 to the stored distance of 4 and saves the new value 7.",
  ),
  20: worked(
    "count = 2\nwhile count > 0:\n    print(count)\n    count -= 1",
    "2\n1",
    "Each loop prints the current value and subtracts 1, so the question eventually becomes False.",
  ),
  24: worked(
    'start = 3\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start + 1):\n    total += number\n\nprint(f"Total: {total}")',
    "3\n2\n1\nTotal: 6",
    "The countdown and total use 3, so this model has a different result from the checkpoint mission.",
  ),
  25: worked(
    'landmarks = ["bridge", "cave"]\nprint(landmarks)',
    "['bridge', 'cave']",
    "The brackets hold two ordered text items in one list.",
  ),
  26: worked(
    'camps = ["Pine", "River"]\nprint(len(camps))',
    "2",
    "There are two items between the brackets, so len() returns 2.",
  ),
  27: worked(
    'signals = ["red", "amber", "green"]\nprint(signals[2])',
    "green",
    "Index 2 selects the third item because list positions begin at 0.",
  ),
  28: worked(
    'tools = ["lamp", "rope"]\ntools[1] = "map"\ntools.append("compass")\nprint(tools)',
    "['lamp', 'map', 'compass']",
    'Index 1 replaces "rope", then append() places "compass" at the end.',
  ),
  29: worked(
    'camps = ["Pine", "River"]\nfor camp in camps:\n    print(camp)',
    "Pine\nRiver",
    "The loop stores one camp in camp on each visit and prints it.",
  ),
  30: worked(
    'tools = ["lamp"]\ntools.append("compass")\nprint(len(tools))\nfor tool in tools:\n    print(tool)',
    "2\nlamp\ncompass",
    "This model appends, counts, and visits a different two-item manifest.",
  ),
  31: worked(
    'camp = {"name": "River", "spaces": 4}\nprint(camp)',
    "{'name': 'River', 'spaces': 4}",
    'The keys "name" and "spaces" label two different kinds of values.',
  ),
  32: worked(
    'camp = {"name": "River", "spaces": 4}\nprint(camp["spaces"])',
    "4",
    'The quoted key "spaces" retrieves its matching value 4.',
  ),
  33: worked(
    'camp = {"status": "closed"}\ncamp["status"] = "open"\nprint(camp["status"])',
    "open",
    'Assigning through the "status" key replaces the earlier value.',
  ),
  34: worked(
    'camp = {"name": "River", "spaces": 4}\nfor key in camp:\n    print(key)',
    "name\nspaces",
    "A direct dictionary loop visits the two keys, not their values.",
  ),
  35: worked(
    'camp = {"name": "River", "spaces": 4}\nfor key, value in camp.items():\n    print(f"{key}: {value}")',
    "name: River\nspaces: 4",
    ".items() supplies a key and its matching value on each loop visit.",
  ),
  36: worked(
    'camp = {"name": "River", "status": "closed"}\ncamp["status"] = "open"\nfor key, value in camp.items():\n    print(f"{key}: {value}")',
    "name: River\nstatus: open",
    "This record uses different labels and values while demonstrating update-before-loop.",
  ),
  37: worked(
    'marker = (2, 7)\nrow, column = marker\nprint(f"{row}, {column}")',
    "2, 7",
    "Unpacking sends the first tuple value to row and the second to column.",
  ),
  38: worked(
    'badges = {"blue", "blue", "gold"}\nprint(len(badges))',
    "2",
    'The repeated "blue" is kept only once, leaving two unique values.',
  ),
  39: worked(
    'badges = {"blue", "gold"}\nprint("silver" in badges)',
    "False",
    'The set has no "silver" item, so the membership question is False.',
  ),
  40: worked(
    'camps = ["Pine", "River"]\nrecord = {"guide": "Ari"}\nprint("River" in camps)\nprint("guide" in record)',
    "True\nTrue",
    'The list contains "River", and the dictionary contains the key "guide".',
  ),
  41: worked(
    'stops = ["Pine", "River"]\nmarker = (2, 7)\nbadges = {"blue", "gold"}\nprint(stops[1])\nprint(marker[0])\nprint("gold" in badges)',
    "River\n2\nTrue",
    "The list, tuple, and set each serve a different collection job.",
  ),
  42: worked(
    'marker = (2, 7)\nbadges = {"blue", "blue", "gold"}\nrow, column = marker\nprint(f"{row}, {column}")\nprint("gold" in badges)\nprint(len(badges))',
    "2, 7\nTrue\n2",
    "This checkpoint model uses different coordinates and tags from the learner mission.",
  ),
  43: worked(
    'def beacon():\n    print("Found")\n\nbeacon()',
    "Found",
    "Python saves the beacon body, then the unindented call runs it.",
  ),
  44: worked(
    'def announce(place):\n    print(f"Next: {place}")\n\nannounce("River")',
    "Next: River",
    'The argument "River" fills the place parameter for this call.',
  ),
  45: worked(
    "def add(left, right):\n    print(left + right)\n\nadd(2, 6)",
    "8",
    "The two different arguments fill left and right in order and produce 8.",
  ),
  46: worked(
    "def square(number):\n    return number * number\n\nprint(square(3))",
    "9",
    "square(3) returns 9 to the surrounding print() call.",
  ),
  48: worked(
    'def analyze(route):\n    return f"Stops: {len(route)}"\n\nprint(analyze(["west", "north"]))',
    "Stops: 2",
    "The model analyzes a different route with two stops.",
  ),
  50: worked(
    'try:\n    print(8 / 0)\nexcept ZeroDivisionError:\n    print("not possible")',
    "not possible",
    "The failing division jumps to a different fallback message instead of stopping the program.",
  ),
  51: worked(
    'text = "north"\ntry:\n    print(int(text))\nexcept ValueError:\n    print("use digits")',
    "use digits",
    'The named value "north" cannot become an integer, so the matching handler runs.',
  ),
  53: worked(
    'def positive(text):\n    value = int(text)\n    if value <= 0:\n        return "invalid"\n    return value\n\nprint(positive("-2"))',
    "invalid",
    "The different negative sample reaches the early return before the final return.",
  ),
  54: worked(
    'def safe_average(total, count):\n    if count == 0:\n        return "no average"\n    return total / count\n\nprint(safe_average(12, 0))',
    "no average",
    "The zero guard returns the model's fallback before division happens.",
  ),
  55: worked(
    'with open("journal.txt", "w") as file:\n    file.write("camp")\nprint("stored")',
    "stored",
    "The with block safely closes a different file before the status is printed.",
  ),
  56: worked(
    'with open("journal.txt", "w") as file:\n    file.write("River")\nprint("entry written")',
    "entry written",
    "write() places different text into the open journal file.",
  ),
  57: worked(
    'with open("route.txt", "w") as file:\n    file.write("north\\neast")\nprint("route saved")',
    "route saved",
    "\\n separates the two route words inside the file.",
  ),
  58: worked(
    'with open("journal.txt", "w") as file:\n    file.write("camp")\nwith open("journal.txt") as file:\n    print(file.read())',
    "camp",
    "read() returns all the text from the reopened journal.",
  ),
  59: worked(
    'with open("route.txt", "w") as file:\n    file.write("north\\neast\\n")\n\nwith open("route.txt") as file:\n    for line in file:\n        print(line)',
    "north\n\neast\n",
    "Each stored line ending combines with print() to leave a blank display line.",
  ),
  60: worked(
    'line = "rope\\n"\nprint(line.strip())',
    "rope",
    "strip() removes the hidden line ending from a different line of text.",
  ),
  62: worked(
    "import math\nprint(math.sqrt(25))",
    "5.0",
    "The imported math toolbox calculates the square root of a different number.",
  ),
  63: worked(
    "import math\nprint(math.sqrt(36))",
    "6.0",
    "math.sqrt() returns the number whose square is 36.",
  ),
  64: worked(
    "import math\nprint(math.ceil(7 / 3))",
    "3",
    "7 divided by 3 is a little more than 2, so ceil() rounds upward to 3.",
  ),
  65: worked(
    "import random\nrandom.seed(3)\nprint(random.randint(1, 6))",
    "2",
    "Seed 3 makes this different first die roll repeat as 2.",
  ),
  66: worked(
    "import random\nrandom.seed(5)\nprint(random.randint(1, 6))",
    "5",
    "randint includes both boundaries, and seed 5 makes this sample repeat as 5.",
  ),
  67: worked(
    "import math\nimport random\n\ndistance = 10\ntrips = math.ceil(distance / 4)\nrandom.seed(3)\nroll = random.randint(1, 6)\nprint(trips)\nprint(roll)",
    "3\n2",
    "The model combines a different trip distance and seed from the checkpoint.",
  ),
  68: worked(
    "from statistics import mean\nprint(mean([1, 3, 5]))",
    "3",
    "The directly imported mean() returns the average of a different list.",
  ),
  69: worked(
    "from statistics import mean as average\nprint(average([4, 8]))",
    "6",
    "The alias average calls mean() for a different pair of numbers.",
  ),
  70: worked(
    "from statistics import mean\nimport math\n\ndef planned(items):\n    return math.ceil(mean(items))\n\nprint(planned([4, 5, 6]))",
    "5",
    "The function nests the same tools around a different list and result.",
  ),
  73: worked(
    'class Waypoint:\n    pass\n\nprint("Waypoint ready")',
    "Waypoint ready",
    "pass keeps this different empty blueprint valid until it gains behavior.",
  ),
  74: worked(
    'class Waypoint:\n    pass\n\nmarker = Waypoint()\nprint("Waypoint")',
    "Waypoint",
    "Calling Waypoint() constructs a marker object from a different blueprint.",
  ),
  75: worked(
    'class Beacon:\n    def __init__(self):\n        print("active")\n\nBeacon()',
    "active",
    "Constructing a Beacon automatically runs its setup method.",
  ),
  76: worked(
    'class Guide:\n    def __init__(self, name):\n        self.name = name\n\nguide = Guide("Ari")\nprint(guide.name)',
    "Ari",
    "The Guide object keeps a different name on its own self attribute.",
  ),
  77: worked(
    'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\nscout = Explorer("Ari")\nprint(scout.name)',
    "Ari",
    "Dot access reads the different name stored on this Explorer object.",
  ),
  78: worked(
    'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n\nguide = Explorer("Kai", "guide")\nprint(f"{guide.name}: {guide.role}")',
    "Kai: guide",
    "This model stores and formats a different explorer card.",
  ),
  79: worked(
    'class Beacon:\n    def status(self):\n        return "active"\n\nprint(Beacon().status())',
    "active",
    "The status method gives a different object its own reusable action.",
  ),
  80: worked(
    'class Guide:\n    def greet(self, name):\n        return f"Welcome, {name}"\n\nprint(Guide().greet("Ari"))',
    "Welcome, Ari",
    "Only the name argument is supplied; Python provides self for this different greeting method.",
  ),
  81: worked(
    'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def label(self):\n        return self.name\n\nprint(Explorer("Ari").label())',
    "Ari",
    "The method returns a different object's stored name.",
  ),
  82: worked(
    "class Pack:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\npack = Pack()\npack.add()\npack.add()\nprint(pack.count)",
    "2",
    "Two method calls change this model object's state from 0 to 2.",
  ),
  83: worked(
    "class Pack:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\na = Pack()\nb = Pack()\na.add()\nb.add()\nb.add()\nprint(a.count)\nprint(b.count)",
    "1\n2",
    "Changing both packs a different number of times proves their counts stay independent.",
  ),
  84: worked(
    'class QuestPack:\n    def __init__(self):\n        self.items = []\n\n    def add(self, item):\n        self.items.append(item)\n\n    def total(self):\n        return len(self.items)\n\npack = QuestPack()\npack.add("map")\npack.add("lamp")\nprint(pack.total())',
    "2",
    "The model stores two different items, so total() returns 2.",
  ),
  85: worked(
    'def parse_quantity(text):\n    try:\n        value = int(text)\n    except ValueError:\n        return "invalid"\n\n    if value <= 0:\n        return "invalid"\n\n    return value\n\nprint(parse_quantity("4"))',
    "4",
    "The different positive sample passes both safety checks and returns 4.",
  ),
  86: worked(
    'class QuestPack:\n    def __init__(self):\n        self.items = []\n\n    def add(self, item):\n        self.items.append(item)\n\n    def total(self):\n        return len(self.items)\n\npack = QuestPack()\npack.add("map")\npack.add("lamp")\nprint(pack.total())',
    "2",
    "This project model uses two different items instead of the learner's one-item test.",
  ),
  87: worked(
    'def load_entries(lines, pack):\n    for line in lines:\n        value = line.strip()\n        if value:\n            pack.append(value)\n\nentries = []\nload_entries(["north\\n", "", "east\\n"], entries)\nprint(len(entries))',
    "2",
    "A plain list demonstrates cleaning and skipping blank lines without copying the QuestPack project solution.",
  ),
  88: worked(
    'with open("summary.txt", "w") as file:\n    file.write("Stops: 3\\n")\nprint("Stops: 3")',
    "Stops: 3",
    "The model writes a different report filename, label, and value.",
  ),
  89: worked(
    'def label_count(count):\n    return f"Stops: {count}"\n\nstops = ["Pine"]\nsummary = label_count(len(stops))\nwith open("summary.txt", "w") as file:\n    file.write(f"{summary}\\n")\nprint(summary)',
    "Stops: 1",
    "This smaller orchestration model connects a function, collection, and file without revealing the final tracker solution.",
  ),
});

function normalizeMarkdown(value) {
  return value.replaceAll("\\_", "_").replace(/\r/g, "").trim();
}

function sectionsByHeading(body) {
  const headings = [...body.matchAll(/^### (.+)$/gm)];
  return new Map(
    headings.map((match, index) => [
      match[1],
      body
        .slice(match.index + match[0].length, headings[index + 1]?.index)
        .replace(/\n---\s*$/, "")
        .trim(),
    ]),
  );
}

function firstPythonCode(value) {
  return value.match(/```python\n([\s\S]*?)\n```/)?.[1] ?? "";
}

function firstTextCode(value, label) {
  const expression = new RegExp(
    `\\*\\*${label}(?: \\([^\\n]*\\))?:\\*\\*\\n+\`\`\`text\\n([\\s\\S]*?)\\n\`\`\``,
  );
  return value.match(expression)?.[1] ?? "";
}

function bullets(value) {
  return [...value.matchAll(/^- (.+)$/gm)].map((match) => match[1]);
}

function symbols(value, levelId) {
  return bullets(value).map((entry) => {
    const separator = entry.match(/^(.*?)\s+—\s*(.*)$/);
    const rawCode = separator?.[1].trim() ?? entry.trim();
    const rawMeaning = separator?.[2].trim() ?? "";
    const code = rawCode.replace(/^`|`$/g, "");
    if (!rawMeaning) {
      throw new Error(
        `Level ${levelId} symbol \`${code}\` needs a beginner-friendly explanation.`,
      );
    }
    return {
      code,
      meaning: rawMeaning,
    };
  });
}

function threeHints(rawHints) {
  if (rawHints.length >= 3) {
    return [rawHints[0], rawHints[1], rawHints.slice(2).join(" ")];
  }
  const progressiveFallbacks = [
    "Compare your code with the worked example one line at a time.",
    "Run the program and compare every output line with the example.",
  ];
  return [...rawHints, ...progressiveFallbacks].slice(0, 3);
}

export function parseCurriculumMarkdown(markdown) {
  return markdown
    .split(/^## Level /m)
    .slice(1)
    .map((block) => {
      const match = block.match(/^(\d+): (.+)\n([\s\S]*)$/);
      if (!match) {
        throw new Error("Each curriculum level needs a numbered heading.");
      }
      const [, rawId, rawTitle, body] = match;
      const sections = sectionsByHeading(body);
      const teaching = sections.get("Teaching") ?? "";
      const [what, why = ""] = teaching.split(/\n\n\*\*Why it matters:\*\* /);
      const exampleSection =
        [...sections.entries()].find(([heading]) =>
          heading.startsWith("Example"),
        )?.[1] ?? "";
      const exampleExplanation = exampleSection
        .replace(/```python\n[\s\S]*?\n```\n?/, "")
        .replace(
          /\*\*(Output|Error output)(?: \([^\n]*\))?:\*\*\n+```text\n[\s\S]*?\n```\n?/,
          "",
        )
        .trim();

      const level = {
        id: Number(rawId),
        title: normalizeMarkdown(rawTitle),
        objective: normalizeMarkdown(sections.get("Objective") ?? ""),
        lesson: {
          what: normalizeMarkdown(what),
          symbols: symbols(sections.get("Symbols") ?? "", Number(rawId)),
          example: {
            code: normalizeMarkdown(firstPythonCode(exampleSection)),
            stdout: normalizeMarkdown(firstTextCode(exampleSection, "Output")),
            stderr: normalizeMarkdown(
              firstTextCode(exampleSection, "Error output"),
            ),
            explanation:
              normalizeMarkdown(exampleExplanation) ||
              "The example shows the expected result for this mission.",
          },
          why: normalizeMarkdown(why),
        },
        challenge: {
          brief: normalizeMarkdown(sections.get("Learner challenge") ?? ""),
          successCriteria: bullets(sections.get("Success criteria") ?? "").map(
            normalizeMarkdown,
          ),
          starter: normalizeMarkdown(
            firstPythonCode(sections.get("Starter code") ?? ""),
          ),
          hints: threeHints(bullets(sections.get("Hints") ?? "")).map(
            normalizeMarkdown,
          ),
          success: normalizeMarkdown(sections.get("Completion message") ?? ""),
        },
      };
      const adaptedExample = EXAMPLE_ADAPTATIONS[level.id];
      if (adaptedExample) {
        level.lesson.example = {
          ...level.lesson.example,
          ...adaptedExample,
        };
      }
      return level;
    });
}

export function renderContentModule(content) {
  return `// Generated from docs/curriculum/python-quest-revised-beginner-curriculum.md.\n// Run npm run generate:curriculum after updating that source.\n\n// prettier-ignore\nexport const revisedLearnerContent = Object.freeze(${JSON.stringify(content, null, 2)});\n`;
}

export function renderSourceMapping(content) {
  const rows = content.map(({ id, title }) => {
    const notes = [];
    if (EXAMPLE_ADAPTATIONS[id]) {
      notes.push(
        "Worked example uses an independent game scenario so it teaches transfer without revealing the challenge solution.",
      );
    }
    if (COMPATIBILITY_NOTES[id]) {
      notes.push(COMPATIBILITY_NOTES[id]);
    }
    const status =
      notes.length > 0
        ? `Source learner content with documented adaptation: ${notes.join(" ")}`
        : "Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged.";
    return `| ${id} | ${title.replaceAll("|", "\\|")} | ${status} |`;
  });

  return `# Trailcraft source curriculum mapping\n\nThis generated record maps the canonical revised curriculum to the 100-level Trailcraft catalog. Levels 1–89 retain their existing IDs and unit order; Levels 90–100 form the documented Applied Data & Automation extension. Learner-facing fields come from \`python-quest-revised-beginner-curriculum.md\`; validation IDs, rewards, progression, and deterministic input fixtures remain on their original records unless a compatibility note below says otherwise.\n\nThe Markdown file is the maintained curriculum source. Run \`npm run generate:curriculum\` after changing it; do not hand-edit the generated learner-content module or this mapping.\n\n| Level | Source title | Mapping |\n| ---: | --- | --- |\n${rows.join("\n")}\n\n## Compatibility rules\n\n- Compatibility mappings keep the source's learning goal but replace starter code that would otherwise be a syntax, unavailable-capability, or runtime failure. Those replacements fail through the authored checker instead.\n- Level 22 replaces an unnecessary three-value \`range()\` jump with the required two-value bridge and coordinates its checker contracts.\n- Level 49 intentionally remains the sole broken-example runtime display.\n- Level 51 couples its named \`ValueError\` requirement to a targeted validator, reference solution, and starter.\n- Level 59 couples its line-ending behavior to the checker, reference solution, and near-miss fixture.\n- Levels 88–89 retain all existing IDs and rewards; only their existing validation policy is widened to permit their source-authored file writes.\n- Levels 90–100 are the additive Trailcraft migration; Level 90 introduces \`split(separator)\`, and the remaining levels combine prior tools into applied data and automation stages.\n`;
}

export async function generate() {
  const markdown = await readFile(sourcePath, "utf8");
  const content = parseCurriculumMarkdown(markdown);
  const expectedIds = Array.from({ length: 100 }, (_, index) => index + 1);
  if (
    content.length !== 100 ||
    content.some(({ id }, index) => id !== expectedIds[index])
  ) {
    throw new Error("Expected exactly the ordered Levels 1 through 100.");
  }
  await writeFile(outputPath, renderContentModule(content), "utf8");
  await writeFile(mappingPath, renderSourceMapping(content), "utf8");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await generate();
}
