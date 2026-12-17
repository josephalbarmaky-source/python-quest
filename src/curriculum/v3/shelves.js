export const shelves = {
  "variables-input": {
    summary:
      "Store meaningful values in named variables, read text from the keyboard, convert numeric input, and describe a result with exact formatting. These five missions retain the five objectives in Lab 2.",
    syntax: [
      "name = value",
      "text = input()",
      "number = float(input())",
      'print(f"{number:.2f}")',
    ],
    commonMistakes: [
      "input() returns text until converted.",
      "The = sign stores a value; it is not a mathematical equality test.",
      "Keep commas out of numeric literals: 98456, not 98,456.",
    ],
    examples: [
      {
        code: 'income = 2400\nexpenses = 1750\nremaining = income - expenses\nprint("Remaining:", remaining)',
        stdout: "Remaining: 650",
        inputs: [],
        explanation:
          "Store both amounts before subtracting. The remaining amount is 650; the label and number are separate print arguments.",
      },
    ],
    lessonKeys: [
      "variables-input/profit",
      "variables-input/typed-input",
      "variables-input/operators",
      "variables-input/decimal-division",
      "variables-input/currency",
    ],
  },
  expressions: {
    summary:
      "Choose readable variable names and combine previously learned input, conversion, arithmetic and formatting to solve five complete Lab 3 exercises. Formulas are supplied; focus on translating steps accurately.",
    syntax: [
      "mean = total / count",
      "celsius = (fahrenheit - 32) * 5 / 9",
      'print(f"{amount:.2f}")',
    ],
    commonMistakes: [
      "Group a whole sum before dividing it.",
      "Convert height from centimetres to metres before squaring.",
      "Apply tax to the subtotal before subtracting the gift certificate.",
    ],
    examples: [
      {
        code: 'length = 7.5\nwidth = 2.0\narea = length * width\nprint(f"Area: {area:.2f}")',
        stdout: "Area: 15.00",
        inputs: [],
        explanation:
          "The product is calculated numerically, then .2f displays 15.00. Formatting does not replace the stored number.",
      },
    ],
    lessonKeys: [
      "expressions/identifiers",
      "expressions/five-grades",
      "expressions/temperature",
      "expressions/body-composition",
      "expressions/restaurant",
    ],
  },
  "numeric-calculations": {
    summary:
      "Translate supplied formulas into small, clearly sequenced programs. Each Lab 4 task starts with an algorithm in comments, reads the requested number of values, calculates intermediate results, and formats its final output.",
    syntax: [
      "# Read, calculate, display",
      "root = value ** 0.5",
      'print(f"{value:.2e}")',
    ],
    commonMistakes: [
      "Population variance divides by the full count, not count minus one.",
      "Square a difference with parentheses around the subtraction.",
      "Scientific notation uses e; .2e and .6e have different precision.",
    ],
    examples: [
      {
        code: 'minutes = 185\nhours = minutes // 60\nleft = minutes % 60\nprint(f"{hours} hours and {left} minutes")',
        stdout: "3 hours and 5 minutes",
        inputs: [],
        explanation:
          "Three complete groups of sixty leave five minutes. The quotient and remainder reconstruct the original 185 minutes.",
      },
    ],
    lessonKeys: [
      "numeric-calculations/four-average",
      "numeric-calculations/standard-deviation",
      "numeric-calculations/point-distance",
      "numeric-calculations/percentage-change",
      "numeric-calculations/cylinder",
      "numeric-calculations/minutes",
      "numeric-calculations/scientific",
      "numeric-calculations/scientific-product",
    ],
  },
  foundations: {
    summary:
      "Slow down and trace how values change. Practise reassignment, expression order, output formatting, comments and finding calculation mistakes before introducing decisions or repetition.",
    syntax: [
      "name = name + amount",
      'print(f"{value:.2f}")',
      "# Explain why this step exists",
    ],
    commonMistakes: [
      "An assignment replaces the earlier value.",
      "Quoted variable names print as text.",
      "Fix one cause at a time and rerun the same sample.",
    ],
    examples: [
      {
        code: 'first = "map"\nsecond = "rope"\nsaved = first\nfirst = second\nsecond = saved\nprint(first, second)',
        stdout: "rope map",
        inputs: [],
        explanation:
          "Save the original first value before overwriting it. The temporary variable makes the final pair rope map.",
      },
    ],
    lessonKeys: [
      "foundations/reassignment",
      "foundations/labels",
      "foundations/precedence",
      "foundations/conversion",
      "foundations/swap",
      "foundations/receipt",
    ],
  },
  comparisons: {
    summary:
      "Expressions can answer yes-or-no questions. Compare numbers and text, build compound conditions with and/or/not, and test exact boundary cases while keeping the result as a Boolean value.",
    syntax: ["value == target", "low <= value and value <= high", "not ready"],
    commonMistakes: [
      "= assigns; == compares.",
      "At an inclusive boundary use <= or >=.",
      "and requires both conditions; or requires at least one.",
    ],
    examples: [
      {
        code: "temperature = 18\nready = temperature >= 12 and temperature <= 24\nprint(ready)\nprint(not ready)",
        stdout: "True\nFalse",
        inputs: [],
        explanation:
          "Both inclusive bounds are true, so ready is True. not reverses that single Boolean to False.",
      },
    ],
    lessonKeys: [
      "comparisons/equality",
      "comparisons/threshold",
      "comparisons/range",
      "comparisons/either",
      "comparisons/negation",
      "comparisons/compound",
      "comparisons/readiness",
    ],
  },
  decisions: {
    summary:
      "Use Boolean expressions to choose which statements run. Start with one optional action, add alternatives, build ordered categories, and combine decisions with the numeric calculations you already know.",
    syntax: ["if condition:", "    action()", "elif other_condition:", "else:"],
    commonMistakes: [
      "Indent all statements belonging to a branch.",
      "An elif chain stops at the first true condition.",
      "Separate if statements can both run; an if/else chooses one.",
    ],
    examples: [
      {
        code: 'distance = 14\nif distance <= 10:\n    fee = 3\nelse:\n    fee = 6\nprint("Fee:", fee)',
        stdout: "Fee: 6",
        inputs: [],
        explanation:
          "Fourteen fails the near-distance condition, so the else branch supplies six. The shared print follows the decision.",
      },
    ],
    lessonKeys: [
      "decisions/single-if",
      "decisions/two-paths",
      "decisions/three-categories",
      "decisions/discount",
      "decisions/nested",
      "decisions/parity",
      "decisions/maximum",
      "decisions/safe-division",
      "decisions/shipping",
    ],
  },
  "while-loops": {
    summary:
      "Repeat while a condition remains true. Track a counter, accumulate results, stop at a sentinel, and retry input without losing the accepted data. Each loop must have a clear route to termination.",
    syntax: ["while condition:", "    counter = counter + 1", "total += value"],
    commonMistakes: [
      "Update the value tested by the condition.",
      "Do not include a sentinel in the calculation.",
      "Initialise a total before the loop, not inside it.",
    ],
    examples: [
      {
        code: 'remaining = 9\nsteps = 0\nwhile remaining > 0:\n    remaining -= 3\n    steps += 1\nprint("Steps:", steps)',
        stdout: "Steps: 3",
        inputs: [],
        explanation:
          "The state moves 9 to 6 to 3 to 0. Three updates terminate the loop; the summary prints only once.",
      },
    ],
    lessonKeys: [
      "while-loops/counter",
      "while-loops/countdown",
      "while-loops/running-total",
      "while-loops/sentinel",
      "while-loops/retry",
      "while-loops/growth",
      "while-loops/digit-count",
      "while-loops/session-summary",
    ],
  },
  "for-loops": {
    summary:
      "Use for when the number of repetitions is known. Understand exclusive range endpoints, choose a starting value, combine loops with decisions, and assemble small reports from repeated calculations.",
    syntax: [
      "for number in range(stop):",
      "for number in range(start, stop):",
      "    print(number)",
    ],
    commonMistakes: [
      "range stops before its second argument.",
      "Initialise accumulators outside the loop.",
      "Indent only the statements that should repeat.",
    ],
    examples: [
      {
        code: 'total = 0\nfor number in range(2, 6):\n    total += number\nprint("Total:", total)',
        stdout: "Total: 14",
        inputs: [],
        explanation:
          "The range visits 2, 3, 4 and 5. Their accumulated total is 14; six is the excluded stop.",
      },
    ],
    lessonKeys: [
      "for-loops/zero-range",
      "for-loops/start-stop",
      "for-loops/squares",
      "for-loops/even-filter",
      "for-loops/product",
      "for-loops/fixed-readings",
      "for-loops/grid",
      "for-loops/times-table",
    ],
  },
  lists: {
    summary:
      "Keep related values in an ordered list. Access, update and append items, iterate over their contents, and build small summaries while preserving the original order.",
    syntax: [
      'items = ["map", "water"]',
      "items[0]",
      "items.append(value)",
      "for item in items:",
    ],
    commonMistakes: [
      "The first index is zero.",
      "A list length is one more than its final valid index.",
      "Resetting an output list inside a loop discards earlier items.",
    ],
    examples: [
      {
        code: "weights = [2, 5, 4]\nlight = []\nfor weight in weights:\n    if weight < 5:\n        light.append(weight)\nprint(light)",
        stdout: "[2, 4]",
        inputs: [],
        explanation:
          "The new list retains two then four in encounter order. The five-unit item fails the strict less-than condition.",
      },
    ],
    lessonKeys: [
      "lists/literal",
      "lists/length",
      "lists/index",
      "lists/update",
      "lists/append",
      "lists/iterate",
      "lists/list-total",
      "lists/filter",
      "lists/search",
      "lists/packing",
    ],
  },
  text: {
    summary:
      "Treat text as data that can be normalised, split, searched and assembled. Learn a small set of useful string methods and make whitespace and case handling explicit instead of assuming input is already clean.",
    syntax: ["text.strip()", "text.lower()", "text.upper()", 'text.split(",")'],
    commonMistakes: [
      "String methods return a new value; save or use it.",
      "strip removes edge whitespace, not spaces between words.",
      "split requires the separator actually used in the input.",
    ],
    examples: [
      {
        code: 'fields = " North , EAST , camp ".split(",")\nfor field in fields:\n    print(field.strip().lower())',
        stdout: "north\neast\ncamp",
        inputs: [],
        explanation:
          "Split identifies three fields. Trimming removes each field edge; lower then normalises its spelling before display.",
      },
    ],
    lessonKeys: [
      "text/case",
      "text/trim",
      "text/normalise",
      "text/split",
      "text/text-index",
      "text/count-text",
      "text/build-message",
      "text/clean-roster",
    ],
  },
  functions: {
    summary:
      "Give a repeated operation a name, supply values through parameters, and return results for callers to use. Separate computation from display, test more than one input, and combine small functions into a clear workflow.",
    syntax: [
      "def function_name(parameter):",
      "    return result",
      "answer = function_name(value)",
    ],
    commonMistakes: [
      "Defining a function does not call it.",
      "print displays a result; return sends it back to the caller.",
      "A local variable belongs to its function call.",
    ],
    examples: [
      {
        code: "def remaining(total, used):\n    return total - used\nanswer = remaining(28, 9)\nprint(answer)",
        stdout: "19",
        inputs: [],
        explanation:
          "The two arguments become local parameters. return sends 19 to the caller, which stores and displays it.",
      },
    ],
    lessonKeys: [
      "functions/first-function",
      "functions/parameter",
      "functions/two-parameters",
      "functions/return",
      "functions/reusable-formula",
      "functions/default",
      "functions/local-values",
      "functions/guard-return",
      "functions/predicate",
      "functions/compose",
      "functions/copy-transform",
      "functions/quote-service",
    ],
  },
  records: {
    summary:
      "Use meaningful keys to organise fields and counts. Read and update dictionary values, handle missing keys, iterate in insertion order, and combine dictionaries into small record collections.",
    syntax: [
      'record = {"name": "Ari", "points": 4}',
      'record["points"] = 8',
      "if key in record:",
      "for key, value in record.items():",
    ],
    commonMistakes: [
      "A dictionary lookup uses a key, not a numeric position.",
      "Check a potentially missing key before looking it up.",
      "Repeated keys replace earlier values; they do not create duplicate entries.",
    ],
    examples: [
      {
        code: 'stock = {"tent": 2, "lamp": 6}\nstock["tent"] = stock["tent"] + 1\nfor item, count in stock.items():\n    print(item, count)',
        stdout: "tent 3\nlamp 6",
        inputs: [],
        explanation:
          "Only the tent count changes to three. items() then exposes both fields of each pair in insertion order.",
      },
    ],
    lessonKeys: [
      "records/record",
      "records/update-field",
      "records/new-key",
      "records/key-membership",
      "records/keys",
      "records/items",
      "records/word-counts",
      "records/record-list",
      "records/record-filter",
      "records/inventory",
    ],
  },
  "tuples-sets": {
    summary:
      "Choose a collection shape that expresses the data. Tuples hold fixed groups in order; sets hold unique values for membership checks. Avoid relying on the display order of a set.",
    syntax: [
      "point = (3, 4)",
      "x, y = point",
      'tags = {"map", "rope"}',
      '"map" in tags',
    ],
    commonMistakes: [
      "A tuple is not a mutable list.",
      "A one-item tuple needs a trailing comma.",
      "Set display order is not a stable report format.",
    ],
    examples: [
      {
        code: 'point = (8, 15)\nx, y = point\nprint((x ** 2 + y ** 2) ** 0.5)\nallowed = {"north", "south"}\nprint("east" in allowed)',
        stdout: "17.0\nFalse",
        inputs: [],
        explanation:
          "The tuple keeps two coordinates together and unpacking names them. The separate set answers a membership question without positional indexing.",
      },
    ],
    lessonKeys: [
      "tuples-sets/tuple",
      "tuples-sets/unpack",
      "tuples-sets/return-pair",
      "tuples-sets/unique",
      "tuples-sets/set-membership",
      "tuples-sets/collection-choice",
    ],
  },
  "safe-input": {
    summary:
      "Expect malformed input and handle specific failures clearly. Use try/except around the operation that may fail, retry when appropriate, and keep invalid data out of later calculations.",
    syntax: [
      "try:",
      "    number = int(text)",
      "except ValueError:",
      '    print("Invalid number")',
    ],
    commonMistakes: [
      "Catch the specific expected exception.",
      "A fallback value must be distinguished from a valid measurement.",
      "Do not hide unrelated errors inside an oversized try block.",
    ],
    examples: [
      {
        code: 'fields = ["6", "bad", "4"]\ntotal = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        print("Skipped:", field)\nprint("Total:", total)',
        stdout: "Skipped: bad\nTotal: 10",
        inputs: [],
        explanation:
          "The bad field is reported, while the next valid field is still processed. Six plus four gives ten.",
      },
    ],
    lessonKeys: [
      "safe-input/conversion-error",
      "safe-input/zero-error",
      "safe-input/fallback",
      "safe-input/retry-type",
      "safe-input/retry-range",
      "safe-input/parse-pair",
      "safe-input/skip-bad",
      "safe-input/safe-summary",
    ],
  },
  files: {
    summary:
      "Read and write small text files inside the course sandbox. Make modes explicit, preserve line boundaries, parse rows carefully, and create derived reports without overwriting the source. Files here are virtual and reset to the mission seeds for each run.",
    syntax: [
      'with open("note.txt", "w") as file:',
      '    file.write("ready\\n")',
      'with open("note.txt", "r") as file:',
      "    text = file.read()",
    ],
    commonMistakes: [
      "Mode w replaces existing content.",
      "write does not add a newline automatically.",
      "The sandbox files are not files on your computer.",
    ],
    examples: [
      {
        code: 'with open("shelf-note.txt", "w") as file:\n    file.write("coat\\nfood\\n")\nwith open("shelf-note.txt", "r") as file:\n    for line in file:\n        print(line.strip())',
        stdout: "coat\nfood",
        inputs: [],
        explanation:
          "Writing stores two newline-terminated rows. Reopening in r mode demonstrates that the stored text can be read after the first context closes.",
      },
    ],
    lessonKeys: [
      "files/write",
      "files/newlines",
      "files/read",
      "files/file-lines",
      "files/count-lines",
      "files/append",
      "files/numeric-file",
      "files/write-report",
      "files/clean-copy",
      "files/file-audit",
    ],
  },
  modules: {
    summary:
      "Import a small set of safe standard-library tools. Use math for numeric operations, seed random experiments for repeatability, and give imported functions clear names. The sandbox only allows the modules introduced here.",
    syntax: [
      "import math",
      "math.sqrt(value)",
      "random.seed(7)",
      "from statistics import mean",
    ],
    commonMistakes: [
      "A module name qualifies its functions: math.sqrt.",
      "Random output must be seeded for a repeatable exercise.",
      "An imported alias changes the local name, not the calculation.",
    ],
    examples: [
      {
        code: "import math\nfrom statistics import mean\nreadings = [5, 8, 11]\nprint(mean(readings))\nprint(math.ceil(mean(readings) / 3))",
        stdout: "8\n3",
        inputs: [],
        explanation:
          "The mean is eight. Dividing by three needs three whole packs when the quotient is rounded upward.",
      },
    ],
    lessonKeys: [
      "modules/sqrt",
      "modules/ceil",
      "modules/random",
      "modules/mean",
      "modules/alias",
      "modules/planning-tools",
    ],
  },
  classes: {
    summary:
      "Group related state and behaviour into simple objects. Start with class definitions, initialise each instance separately, use public attributes and methods, then build a small collection of objects with a clear responsibility.",
    syntax: [
      "class Explorer:",
      "    def __init__(self, name):",
      "        self.name = name",
      "    def label(self):",
    ],
    commonMistakes: [
      "self refers to the current instance.",
      "Each instance needs its own mutable list in __init__.",
      "A method must be called with parentheses to run.",
    ],
    examples: [
      {
        code: "class Tank:\n    def __init__(self, litres):\n        self.litres = litres\n    def use(self, amount):\n        self.litres -= amount\ntank = Tank(18)\ntank.use(5)\nprint(tank.litres)",
        stdout: "13",
        inputs: [],
        explanation:
          "Initialisation gives this tank eighteen litres. Its use method changes only that instance, leaving thirteen.",
      },
    ],
    lessonKeys: [
      "classes/definition",
      "classes/instance",
      "classes/initializer",
      "classes/attribute",
      "classes/two-attributes",
      "classes/method",
      "classes/method-data",
      "classes/method-state",
      "classes/state-change",
      "classes/independent",
      "classes/object-list",
      "classes/budget-object",
    ],
  },
  automation: {
    summary:
      "Build reliable small data workflows from ordinary text. Define a row format, clean fields, convert values, reject bad records, group and summarise accepted data, and write deterministic reports with clear counts. This is simple delimited text, not full quoted CSV.",
    syntax: [
      'parts = line.strip().split(",")',
      'record = {"name": parts[0], "amount": float(parts[1])}',
      "totals[key] = totals[key] + amount",
    ],
    commonMistakes: [
      "Check field count before indexing.",
      "Convert numeric fields before arithmetic.",
      "A comma inside a quoted field needs a CSV parser; these exercises explicitly exclude it.",
    ],
    examples: [
      {
        code: 'rows = ["food,3", "gear,9", "food,5"]\ntotals = {}\nfor row in rows:\n    category, text = row.split(",")\n    amount = float(text)\n    if category in totals:\n        totals[category] = totals[category] + amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
        stdout: "food: 8.00\ngear: 9.00",
        inputs: [],
        explanation:
          "Repeated food rows combine into eight while gear keeps nine. The conversion occurs before addition, preventing string concatenation.",
      },
    ],
    lessonKeys: [
      "automation/two-fields",
      "automation/field-count",
      "automation/numeric-field",
      "automation/record-parser",
      "automation/clean-fields",
      "automation/batch-input",
      "automation/accepted-rejected",
      "automation/group-totals",
      "automation/find-largest",
      "automation/deduplicate",
      "automation/file-import",
      "automation/report-export",
      "automation/repeatable-run",
      "automation/automation-audit",
    ],
  },
  project: {
    summary:
      "Build an expense journal in eight recoverable stages. Keep earlier helper definitions, replace the demonstration section as each stage evolves, and finish with a validated import, an object that owns accepted records, and a repeatable report file.",
    syntax: [
      "parse_amount(text)",
      "parse_expense(row)",
      "group_totals(records)",
      "journal.add(record)",
    ],
    commonMistakes: [
      "Keep the source file unchanged; write to a separate report.",
      "Replace earlier demonstration prints so each stage has one clear entry point.",
      "Treat rejected rows as evidence to report, not data to silently discard.",
    ],
    examples: [
      {
        code: 'def nonnegative(text):\n    try:\n        value = float(text)\n    except ValueError:\n        return (False, 0)\n    return (value >= 0, value)\nfor text in ["2.75", "bad", "-4"]:\n    valid, value = nonnegative(text)\n    print(valid)',
        stdout: "True\nFalse\nFalse",
        inputs: [],
        explanation:
          "This small project reminder separates validity from numeric data. Valid positive text, malformed text and a negative value exercise three distinct paths.",
      },
    ],
    lessonKeys: [
      "project/amount-parser",
      "project/row-parser",
      "project/batch-parser",
      "project/category-summary",
      "project/file-reader",
      "project/journal-object",
      "project/report-builder",
      "project/complete-journal",
    ],
  },
};
