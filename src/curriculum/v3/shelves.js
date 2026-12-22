export const shelves = {
  "variables-input": {
    summary:
      "Store values in variables, read what the user types, and print neat results.",
    syntax: [
      "name = value",
      "text = input()",
      "number = float(input())",
      'print(f"{number:.2f}")',
    ],
    commonMistakes: [
      "`input()` always gives text. Use `int()` or `float()` to get a number.",
      "`=` stores a value. It does not compare.",
      "Write `98456`, not `98,456`.",
    ],
    examples: [
      {
        code: 'income = 2400\nexpenses = 1750\nremaining = income - expenses\nprint("Remaining:", remaining)',
        stdout: "Remaining: 650",
        inputs: [],
        explanation:
          "2400 minus 1750 is 650. The comma prints the label and the number on one line.",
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
      "Use input, numbers and formatting together to solve small everyday problems.",
    syntax: [
      "mean = total / count",
      "celsius = (fahrenheit - 32) * 5 / 9",
      'print(f"{amount:.2f}")',
    ],
    commonMistakes: [
      "Add everything first, then divide: `(a + b) / 2`.",
      "Turn centimetres into metres before you square.",
      "Add the tax before you take off the gift card.",
    ],
    examples: [
      {
        code: 'length = 7.5\nwidth = 2.0\narea = length * width\nprint(f"Area: {area:.2f}")',
        stdout: "Area: 15.00",
        inputs: [],
        explanation: "7.5 times 2 is 15, and `:.2f` shows it as 15.00.",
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
    summary: "Turn a formula into code, one small step at a time.",
    syntax: [
      "# Read, calculate, display",
      "root = value ** 0.5",
      'print(f"{value:.2e}")',
    ],
    commonMistakes: [
      "Put parentheses around a subtraction before you square it.",
      "`//` gives the whole part, and `%` gives what is left over.",
      "`:.2e` and `:.6e` show a different number of decimals.",
    ],
    examples: [
      {
        code: 'minutes = 185\nhours = minutes // 60\nleft = minutes % 60\nprint(f"{hours} hours and {left} minutes")',
        stdout: "3 hours and 5 minutes",
        inputs: [],
        explanation:
          "185 minutes holds 3 full hours, with 5 minutes left over.",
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
    summary: "Follow how a value changes from one line to the next.",
    syntax: [
      "name = name + amount",
      'print(f"{value:.2f}")',
      "# Explain why this step exists",
    ],
    commonMistakes: [
      "A new value replaces the old one.",
      "A name in quotes prints as text, not as its value.",
      "Fix one problem at a time, then run again.",
    ],
    examples: [
      {
        code: 'first = "map"\nsecond = "rope"\nsaved = first\nfirst = second\nsecond = saved\nprint(first, second)',
        stdout: "rope map",
        inputs: [],
        explanation:
          "`saved` keeps “map” safe while `first` gets its new value.",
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
      "Ask yes-or-no questions about numbers and text. The answer is True or False.",
    syntax: ["value == target", "low <= value and value <= high", "not ready"],
    commonMistakes: [
      "`=` stores a value, and `==` compares.",
      "`>= 60` includes 60, and `> 60` does not.",
      "`and` needs both sides to be true. `or` needs one.",
    ],
    examples: [
      {
        code: "temperature = 18\nready = temperature >= 12 and temperature <= 24\nprint(ready)\nprint(not ready)",
        stdout: "True\nFalse",
        inputs: [],
        explanation:
          "18 is between 12 and 24, so `ready` is True. `not` flips it to False.",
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
    summary: "Make your program choose what to do.",
    syntax: ["if condition:", "    action()", "elif other_condition:", "else:"],
    commonMistakes: [
      "Indent every line that belongs to the `if`.",
      "`elif` stops at the first true condition.",
      "Two separate `if` lines can both run.",
    ],
    examples: [
      {
        code: 'distance = 14\nif distance <= 10:\n    fee = 3\nelse:\n    fee = 6\nprint("Fee:", fee)',
        stdout: "Fee: 6",
        inputs: [],
        explanation:
          "14 is not 10 or less, so the `else` block sets the fee to 6.",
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
    summary: "Repeat something until a condition is no longer true.",
    syntax: ["while condition:", "    counter = counter + 1", "total += value"],
    commonMistakes: [
      "Change the value in the condition, or the loop never stops.",
      "Do not add the “stop” value to your total.",
      "Set the total to 0 before the loop, not inside it.",
    ],
    examples: [
      {
        code: 'remaining = 9\nsteps = 0\nwhile remaining > 0:\n    remaining -= 3\n    steps += 1\nprint("Steps:", steps)',
        stdout: "Steps: 3",
        inputs: [],
        explanation:
          "The number goes from 9 to 6, to 3, to 0. That is three steps.",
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
    summary: "Repeat something a known number of times.",
    syntax: [
      "for number in range(stop):",
      "for number in range(start, stop):",
      "    print(number)",
    ],
    commonMistakes: [
      "`range(1, 5)` stops at 4.",
      "Set the total before the loop.",
      "Indent only the lines that should repeat.",
    ],
    examples: [
      {
        code: 'total = 0\nfor number in range(2, 6):\n    total += number\nprint("Total:", total)',
        stdout: "Total: 14",
        inputs: [],
        explanation:
          "The loop adds 2, 3, 4 and 5, which makes 14. It stops before 6.",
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
    summary: "Keep many values in order under one name.",
    syntax: [
      'items = ["map", "water"]',
      "items[0]",
      "items.append(value)",
      "for item in items:",
    ],
    commonMistakes: [
      "The first position is 0.",
      "The last position is one less than the length.",
      "Make the empty result list before the loop, not inside it.",
    ],
    examples: [
      {
        code: "weights = [2, 5, 4]\nlight = []\nfor weight in weights:\n    if weight < 5:\n        light.append(weight)\nprint(light)",
        stdout: "[2, 4]",
        inputs: [],
        explanation:
          "2 and 4 are below 5, so they go into the new list. 5 does not.",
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
    summary: "Clean, split and join text.",
    syntax: ["text.strip()", "text.lower()", "text.upper()", 'text.split(",")'],
    commonMistakes: [
      "A text method gives you new text. Store it or print it.",
      "`strip()` does not remove spaces between words.",
      "Split on the mark that is really in the text.",
    ],
    examples: [
      {
        code: 'fields = " North , EAST , camp ".split(",")\nfor field in fields:\n    print(field.strip().lower())',
        stdout: "north\neast\ncamp",
        inputs: [],
        explanation:
          "The line has three parts. Each one is trimmed and put in small letters.",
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
      "Give a block of code a name, pass values to it, and get an answer back.",
    syntax: [
      "def function_name(parameter):",
      "    return result",
      "answer = function_name(value)",
    ],
    commonMistakes: [
      "Writing `def` does not run the function. You must call it.",
      "`print` shows a value. `return` sends it back.",
      "Variables inside a function are not visible outside it.",
    ],
    examples: [
      {
        code: "def remaining(total, used):\n    return total - used\nanswer = remaining(28, 9)\nprint(answer)",
        stdout: "19",
        inputs: [],
        explanation: "The function gets 28 and 9 and sends back 19.",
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
    summary: "Store values under names, so you can look them up.",
    syntax: [
      'record = {"name": "Ari", "points": 4}',
      'record["points"] = 8',
      "if key in record:",
      "for key, value in record.items():",
    ],
    commonMistakes: [
      "Look up a value by its key, not by its position.",
      "Check that a key exists before you look it up.",
      "Each key can appear only once.",
    ],
    examples: [
      {
        code: 'stock = {"tent": 2, "lamp": 6}\nstock["tent"] = stock["tent"] + 1\nfor item, count in stock.items():\n    print(item, count)',
        stdout: "tent 3\nlamp 6",
        inputs: [],
        explanation:
          "The tent count goes from 2 to 3. `items()` then gives each name with its count.",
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
      "Use a tuple for a small fixed group, and a set for values without repeats.",
    syntax: [
      "point = (3, 4)",
      "x, y = point",
      'tags = {"map", "rope"}',
      '"map" in tags',
    ],
    commonMistakes: [
      "You cannot change an item in a tuple.",
      "A tuple with one item needs a comma: `(5,)`.",
      "A set has no fixed order, so do not count on it when you print.",
    ],
    examples: [
      {
        code: 'point = (8, 15)\nx, y = point\nprint((x ** 2 + y ** 2) ** 0.5)\nallowed = {"north", "south"}\nprint("east" in allowed)',
        stdout: "17.0\nFalse",
        inputs: [],
        explanation:
          "The tuple gives x and y. The set answers whether “east” is allowed.",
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
    summary: "Deal with bad input without stopping your program.",
    syntax: [
      "try:",
      "    number = int(text)",
      "except ValueError:",
      '    print("Invalid number")',
    ],
    commonMistakes: [
      "Say which error you expect, such as `ValueError`.",
      "Do not mix up a real 0 with a failed value.",
      "Put only the risky lines under `try`.",
    ],
    examples: [
      {
        code: 'fields = ["6", "bad", "4"]\ntotal = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        print("Skipped:", field)\nprint("Total:", total)',
        stdout: "Skipped: bad\nTotal: 10",
        inputs: [],
        explanation: "“bad” is skipped, and the loop goes on. 6 plus 4 is 10.",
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
    summary: "Save text to a file and read it back.",
    syntax: [
      'with open("note.txt", "w") as file:',
      '    file.write("ready\\n")',
      'with open("note.txt", "r") as file:',
      "    text = file.read()",
    ],
    commonMistakes: [
      'Mode `"w"` erases what was in the file.',
      "`write()` does not start a new line. Add `\\n`.",
      "These files live inside this app, not on your computer.",
    ],
    examples: [
      {
        code: 'with open("shelf-note.txt", "w") as file:\n    file.write("coat\\nfood\\n")\nwith open("shelf-note.txt", "r") as file:\n    for line in file:\n        print(line.strip())',
        stdout: "coat\nfood",
        inputs: [],
        explanation:
          "The first block saves two lines. The second block opens the file and prints them.",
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
      "Use tools that come with Python, such as `math`, `random` and `statistics`.",
    syntax: [
      "import math",
      "math.sqrt(value)",
      "random.seed(7)",
      "from statistics import mean",
    ],
    commonMistakes: [
      "Write the module name first: `math.sqrt(9)`.",
      "Set the seed once, before you pick random numbers.",
      "After `import mean as average`, you must write `average`.",
    ],
    examples: [
      {
        code: "import math\nfrom statistics import mean\nreadings = [5, 8, 11]\nprint(mean(readings))\nprint(math.ceil(mean(readings) / 3))",
        stdout: "8\n3",
        inputs: [],
        explanation:
          "The average is 8. A third of it is about 2.67, which rounds up to 3.",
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
    summary: "Keep values together with the actions that belong to them.",
    syntax: [
      "class Explorer:",
      "    def __init__(self, name):",
      "        self.name = name",
      "    def label(self):",
    ],
    commonMistakes: [
      "`self` is the object itself.",
      "Make lists inside `__init__`, so each object has its own.",
      "Add parentheses to run a method.",
    ],
    examples: [
      {
        code: "class Tank:\n    def __init__(self, litres):\n        self.litres = litres\n    def use(self, amount):\n        self.litres -= amount\ntank = Tank(18)\ntank.use(5)\nprint(tank.litres)",
        stdout: "13",
        inputs: [],
        explanation:
          "The tank starts with 18 litres and uses 5, so 13 are left.",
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
      "Read rows of data, clean them, skip the bad ones, and write a report.",
    syntax: [
      'parts = line.strip().split(",")',
      'record = {"name": parts[0], "amount": float(parts[1])}',
      "totals[key] = totals[key] + amount",
    ],
    commonMistakes: [
      "Check how many parts a row has before you use them.",
      "Turn amounts into numbers before you add them.",
      "These rows are simple. A comma always separates two parts.",
    ],
    examples: [
      {
        code: 'rows = ["food,3", "gear,9", "food,5"]\ntotals = {}\nfor row in rows:\n    category, text = row.split(",")\n    amount = float(text)\n    if category in totals:\n        totals[category] = totals[category] + amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
        stdout: "food: 8.00\ngear: 9.00",
        inputs: [],
        explanation: "The two food rows add up to 8. Gear stays at 9.",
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
    summary: "Build a complete expense journal, one step at a time.",
    syntax: [
      "parse_amount(text)",
      "parse_expense(row)",
      "group_totals(records)",
      "journal.add(record)",
    ],
    commonMistakes: [
      "Write to a new file, and leave the first file as it is.",
      "Remove test prints from earlier steps.",
      "Count the bad rows, so nothing disappears without a trace.",
    ],
    examples: [
      {
        code: 'def nonnegative(text):\n    try:\n        value = float(text)\n    except ValueError:\n        return (False, 0)\n    return (value >= 0, value)\nfor text in ["2.75", "bad", "-4"]:\n    valid, value = nonnegative(text)\n    print(valid)',
        stdout: "True\nFalse\nFalse",
        inputs: [],
        explanation:
          "2.75 is fine. “bad” is not a number, and -4 is below zero, so both give False.",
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
