// Frozen metadata from the original 100-mission course. Do not derive it from the active curriculum.
export const LEGACY_LESSONS = Object.freeze([
  {
    id: 1,
    title: "Show Your First Text",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Use `print()` to show exactly `Hello, Python!` on one line.",
  },
  {
    id: 2,
    title: "Read a Small Script",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Write a note on the first line, then print `Ready` on the line below it.",
  },
  {
    id: 3,
    title: "Print a Number",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Use `print()` to show the number `12` without quotes.",
  },
  {
    id: 4,
    title: "Add and Subtract",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Use `+` and `-` in one `print()` instruction to calculate and show `10`.",
  },
  {
    id: 5,
    title: "Multiply and Group",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Use multiplication and grouping inside `print()` to calculate and show exactly `18`.",
  },
  {
    id: 6,
    title: "Checkpoint: Camp Supply Sign",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "First Signal",
    },
    brief:
      "Make a two-line Camp Supplies sign. First show `Camp Supplies`. On the next line, let Python calculate and show `14` using `+`, `-`, or `*`.",
  },
  {
    id: 7,
    title: "Name and Update a Value",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Store and print `"north"`, update `direction` to `"south"`, then print it again.',
  },
  {
    id: 8,
    title: "Inspect and Convert Values",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Show the kind of `score`, convert it to text, then print that text.",
  },
  {
    id: 9,
    title: "Place One Value in Text",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Store `"Mira"` in `name` and print `Guide: Mira` with one f-string.',
  },
  {
    id: 10,
    title: "Change Letter Case",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print `TRAIL READY`, then `trail ready`, from the stored `signal`.",
  },
  {
    id: 11,
    title: "Ask for Text",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Use `input()` to ask for a name, then print `Hello, ` followed by whatever name they typed.",
  },
  {
    id: 12,
    title: "Checkpoint: Welcome Card",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Message Maker",
    },
    brief:
      'Ask for a name. Store `"navigator"` in `role` and `"Pine"` in `camp`. Print `NAME is the navigator at Pine` with one f-string (where NAME is the typed input).',
  },
  {
    id: 13,
    title: "Turn Text into a Number",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Read a typed number of trail tokens, convert it to an integer, and print that number plus 1.",
  },
  {
    id: 14,
    title: "Ask Whether Values Match",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Read a trail word and print whether it exactly matches the word `"map"`.',
  },
  {
    id: 15,
    title: "Combine Comparisons",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Read an age and a pass reply. Print the allowed check with `and`, then the blocked check with `or`.",
  },
  {
    id: 16,
    title: "Choose Between Two Paths",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Read an answer. If the answer is exactly `"yes"`, print `"Open"`. For any other answer, print `"Closed"`.',
  },
  {
    id: 17,
    title: "Choose Among Three Paths",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Read a score. Print `"low"` if the score is below 5, `"middle"` if it is below 10, and `"high"` for anything else.',
  },
  {
    id: 18,
    title: "Checkpoint: Trail Gate",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Path Chooser",
    },
    brief:
      "Read a name, then an age. Print `NAME: apprentice` below 13, `NAME: scout` from 13 through 17, and `NAME: explorer` for 18 and older. (Replace NAME with the typed name).",
  },
  {
    id: 19,
    title: "Update a Number in Place",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Start `energy` at `3`, add `2` to it using `+=`, then print it.",
  },
  {
    id: 20,
    title: "Repeat While Something Is True",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Count down from 3 to 1 using a `while` loop.",
  },
  {
    id: 21,
    title: "Visit a Number Sequence",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Write a `for` loop using `range(3)` to print `0`, `1`, and `2`.",
  },
  {
    id: 22,
    title: "Choose Where a Range Starts and Stops",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Use a `for` loop and `range(2, 6)` to print the trail markers `2`, `3`, `4`,\nand `5`, one per line.",
  },
  {
    id: 23,
    title: "Keep a Running Total",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Add the numbers 1 through 4 into `total`, then print `total`.",
  },
  {
    id: 24,
    title: "Checkpoint: Expedition Counter",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Loop Ranger",
    },
    brief:
      "Count down from 4 to 1, then calculate and print `Total: 10` by adding 1 through 4.",
  },
  {
    id: 25,
    title: "Make a List",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Make a list called `supplies` holding exactly `"rope"`, `"water"`, and `"map"` in that order, then print it.',
  },
  {
    id: 26,
    title: "Count List Items",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Make a three-item `tools` list and print its length.",
  },
  {
    id: 27,
    title: "Pick an Item by Position",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print the *second* route direction from the `route` list.",
  },
  {
    id: 28,
    title: "Change and Add List Items",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Replace `"rope"` with `"map"`, append `"snacks"`, then print the completed list.',
  },
  {
    id: 29,
    title: "Visit Every List Item",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print every supply on its own line with a `for` loop.",
  },
  {
    id: 30,
    title: "Checkpoint: Supply Manifest",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "List Keeper",
    },
    brief:
      'Append `"map"` to `supplies`, print the total number of items, then print every supply individually.',
  },
  {
    id: 31,
    title: "Label Values in a Dictionary",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Store `"Mia"` and `"scout"` under the `"name"` and `"role"` keys in the `explorer` dictionary, then print it.',
  },
  {
    id: 32,
    title: "Look Up a Dictionary Value",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Print the value associated with the `"name"` key from the `record` dictionary.',
  },
  {
    id: 33,
    title: "Change a Dictionary Value",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Change `record`\'s role from `"scout"` to `"explorer"`, then print it.',
  },
  {
    id: 34,
    title: "Visit Dictionary Keys",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print each key in `record` with a `for` loop.",
  },
  {
    id: 35,
    title: "Visit Dictionary Key-Value Pairs",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Use `.items()` to print each record key and value.",
  },
  {
    id: 36,
    title: "Checkpoint: Explorer Record",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Dictionary Decoder",
    },
    brief:
      'Build Mia\'s record, promote her role to `"explorer"`, and print every key-value pair.',
  },
  {
    id: 37,
    title: "Pack and Unpack a Tuple",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Make `location = (4, 9)`, unpack it into `x` and `y`, then print them.",
  },
  {
    id: 38,
    title: "Keep Unique Values in a Set",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Make a set with a repeated `"river"` tag and print its unique count.',
  },
  {
    id: 39,
    title: "Ask Whether a Collection Contains a Value",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Print whether the word `"river"` is in the `tags` set.',
  },
  {
    id: 40,
    title: "Use Membership with Different Collections",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Check for `"east"` in the `route` list and `"camp"` in the `record` dictionary.',
  },
  {
    id: 41,
    title: "Choose a Collection for the Job",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Create the `route` list, `coordinates` tuple, and `tags` set exactly as shown, and print the requested checks.",
  },
  {
    id: 42,
    title: "Checkpoint: Route Tags",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Collection Cartographer",
    },
    brief:
      'Unpack the `coordinates`, confirm `"river"` is tagged, and print the number of unique tags.',
  },
  {
    id: 43,
    title: "Define and Call a Function",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Define a function called `signal()` that prints `"Ready"`, then call it.',
  },
  {
    id: 44,
    title: "Receive a Value with a Parameter",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Define `greet(name)` and print a greeting using its parameter.",
  },
  {
    id: 45,
    title: "Supply Arguments to a Function",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Finish the `add(left, right)` function call by giving it the numbers `3` and `4`.",
  },
  {
    id: 46,
    title: "Return a Result",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Write the code inside `double()` to return twice the given number.",
  },
  {
    id: 47,
    title: "Provide a Default Argument",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Give the `badge` function a default `role` of `"scout"`, and call it with only `"Mia"`.',
  },
  {
    id: 48,
    title: "Checkpoint: Route Analyzer",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Function Smith",
    },
    brief:
      "Define an `analyze(route)` function that counts the route list and returns the text `Stops: ` followed by the length.",
  },
  {
    id: 49,
    title: "Read an Error Message",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Repair the broken code by fixing the variable so it can be added to a number, resulting in `5`.",
  },
  {
    id: 50,
    title: "Catch Division by Zero",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Catch dividing `10` by `0` and print `"cannot divide"` as the fallback.',
  },
  {
    id: 51,
    title: "Catch Number Conversion Errors",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Catch the failed `int()` conversion and print `"not a number"`.',
  },
  {
    id: 52,
    title: "Build a Safe Converter",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Define `safe_number(text)` to return the integer if successful, or `0` if it fails.",
  },
  {
    id: 53,
    title: "Stop Early for Invalid Data",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Return exactly `"invalid"` early if the converted number is `0` or less.',
  },
  {
    id: 54,
    title: "Checkpoint: Safe Score",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Safe Scripter",
    },
    brief:
      'Define `safe_average(total, count)`. If `count` is 0, return `"invalid"`. Otherwise, return `total / count`.',
  },
  {
    id: 55,
    title: "Open a File Safely",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Open `note.txt` for writing, write `"ready"`, and print `"saved"` to the screen.',
  },
  {
    id: 56,
    title: "Write Text to an Open File",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Write `"trail"` to `note.txt` and print `"written"` to the screen.',
  },
  {
    id: 57,
    title: "Put Lines in a Text File",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Write `"rope"` and `"map"` on separate file lines, then print `"two lines"` to the screen.',
  },
  {
    id: 58,
    title: "Read a Whole File",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Write `"trail"` to `note.txt`, then use a second `with open` to read and print the whole file.',
  },
  {
    id: 59,
    title: "Read a File One Line at a Time",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Write `"rope\\nmap"` to a file, reopen it, and loop through its lines, printing them.',
  },
  {
    id: 60,
    title: "Remove Line Endings with strip()",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Use `.strip()` to print the `line` variable without its hidden line ending.",
  },
  {
    id: 61,
    title: "Checkpoint: Score Log",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "File Keeper",
    },
    brief:
      "Write 3, 4, and 5 into `scores.txt`, then read them back and print their total.",
  },
  {
    id: 62,
    title: "Import a Module",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Import `math` and print the square root of 9.",
  },
  {
    id: 63,
    title: "Call math.sqrt()",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print the square root of 16 using `math.sqrt()`.",
  },
  {
    id: 64,
    title: "Round Up with math.ceil()",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Print `math.ceil(4.2)`.",
  },
  {
    id: 65,
    title: "Reset a Random Sequence",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Seed `random` with `7`, then print `random.randint(1, 6)`.",
  },
  {
    id: 66,
    title: "Choose a Random Whole Number",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Seed `random` with `2` and print a whole number from `1` through `6`.",
  },
  {
    id: 67,
    title: "Checkpoint: Expedition Planner",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Module Scout",
    },
    brief:
      "Calculate upward trips for distance 9 in groups of 4. Then print a seeded die roll (seed 7).",
  },
  {
    id: 68,
    title: "Import One Tool",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Import `mean` and print the mean of the list `[2, 4, 6]`.",
  },
  {
    id: 69,
    title: "Give an Imported Tool a Short Name",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Import `mean as average` and print the `average` of the list `[3, 5]`.",
  },
  {
    id: 70,
    title: "Combine Module Results in a Function",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Define `planned(items)` to return the upward-rounded mean of the items.",
  },
  {
    id: 71,
    title: "Choose a Repeatable List Item",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Use a seeded random index to print one item from the `items` list.",
  },
  {
    id: 72,
    title: "Checkpoint: Mission Forecast",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Import Navigator",
    },
    brief:
      "Return a rounded mean and a repeatable chosen item as one tuple from the `forecast` function.",
  },
  {
    id: 73,
    title: "Define a Class",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Define an `Explorer` class with a `pass` placeholder, and print `"Explorer ready"`.',
  },
  {
    id: 74,
    title: "Make an Object from a Class",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Make an object from `Explorer`, store it in `scout`, and print its class name text.",
  },
  {
    id: 75,
    title: "Run Setup with __init__",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Make `Explorer` print `"ready"` from inside `__init__` when a new object is constructed.',
  },
  {
    id: 76,
    title: "Store Data on an Object",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Store `name` on a new Explorer inside `__init__`, and print it from `scout`.",
  },
  {
    id: 77,
    title: "Read Data from an Object",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Construct `Mia` as an `Explorer` and print her name using dot access.",
  },
  {
    id: 78,
    title: "Checkpoint: Explorer Card Class",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Object Starter",
    },
    brief:
      'Build an `Explorer` that stores `name` and `role`. Construct `"Mia"` the `"scout"`, and print her formatted card.',
  },
  {
    id: 79,
    title: "Give an Object a Method",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Give `Explorer` a `signal(self)` method that returns `"ready"`.',
  },
  {
    id: 80,
    title: "Give a Method More Information",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Make `greet(self, name)` return an f-string `"Hello, Mia"`.',
  },
  {
    id: 81,
    title: "Return Data from a Method",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Make the `label()` method return the object's stored name.",
  },
  {
    id: 82,
    title: "Change an Object's State",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Start a `Pack` count at 0, write the `add` method, call it once, and print the count.",
  },
  {
    id: 83,
    title: "Keep Objects Independent",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Create two packs `a` and `b`, add to only the first pack, and print their counts.",
  },
  {
    id: 84,
    title: "Checkpoint: Quest Pack Class",
    kind: "checkpoint",
    reward: {
      xp: 30,
      badgeId: "Object Builder",
    },
    brief:
      'Build `QuestPack` with an `add(item)` method and a `total()` method. Add `"rope"` and print `1`.',
  },
  {
    id: 85,
    title: "Project: Parse Quantities",
    kind: "project",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Build `parse_quantity(text)` that returns a positive integer or `"invalid"`.',
  },
  {
    id: 86,
    title: "Project: Build QuestPack",
    kind: "project",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Keep the parser code from the previous level, and add the `QuestPack` class below it. Test it by adding `"rope"`.',
  },
  {
    id: 87,
    title: "Project: Load Entries",
    kind: "project",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Add the `load_entries(lines, pack)` function to your project code. Test it with the list `["rope\\n", "", "map\\n"]`.',
  },
  {
    id: 88,
    title: "Project: Save a Report",
    kind: "project",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Write the string `"Items: 2\\n"` to `report.txt`, and print `"Items: 2"` to the screen.',
  },
  {
    id: 89,
    title: "Final Checkpoint: Quest Pack Tracker",
    kind: "final",
    reward: {
      xp: 50,
      badgeId: "Python Trailblazer",
    },
    brief:
      'Combine the parser, `QuestPack` class, and report writer so the tracker calculates the total and prints `"Items: 2"`.',
  },
  {
    id: 90,
    title: "Split a Delimited Record",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: 'Split `"Pine,7"` at its comma. Print `Pine`, then print `7`.',
  },
  {
    id: 91,
    title: "Clean Fields After Splitting",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Split `" Pine , 7 "`, clean both fields, and print `Pine` then `7`.',
  },
  {
    id: 92,
    title: "Convert a Numeric Field Safely",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Define `safe_score(field)` to return an integer or `0`, then print the result for `"7"`.',
  },
  {
    id: 93,
    title: "Skip Invalid Records",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      'Safely convert `"7"`, `"bad"`, and `"4"`, add only positive values, and print `11`.',
  },
  {
    id: 94,
    title: "Collect Clean Values",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Transform two name-score records into `['Pine', 'River']` and `[7, 4]`.",
  },
  {
    id: 95,
    title: "Summarize Count and Total",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Summarize `[7, 4, 9]` and print `Count: 3` then `Total: 20`.",
  },
  {
    id: 96,
    title: "Calculate a Safe Average",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Define `safe_average(total, count)` and print `5.0` for total 20 and count 4.",
  },
  {
    id: 97,
    title: "Build a Summary Record",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief: "Build and print a summary with count 3, total 18, and average 6.",
  },
  {
    id: 98,
    title: "Format a Text Report",
    kind: "lesson",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Define `format_report(summary)` and print count 3, total 18, and average 6.",
  },
  {
    id: 99,
    title: "Project: Automate a Data Report",
    kind: "project",
    reward: {
      xp: 10,
      badgeId: null,
    },
    brief:
      "Read three scores, calculate count 3 and total 18, save `report.txt`, and print the same report.",
  },
  {
    id: 100,
    title: "Final Checkpoint: Trail Report Automation",
    kind: "final",
    reward: {
      xp: 50,
      badgeId: "Trail Automator",
    },
    brief:
      "Finish the Trail report automation so it prints and saves count 3, total 18, and average 6.0.",
  },
]);
