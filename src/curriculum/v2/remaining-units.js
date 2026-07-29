import { authoredLevel, authoredValidation } from "./authoring.js";

const entries = [
  [
    13,
    "Turn Number Text into a Number",
    ["C_INT_CONVERSION"],
    "Turn typed number text into a number before comparing it.",
  ],
  [
    14,
    "Ask Whether Values Match",
    ["C_EQUALITY"],
    "Use == and != to ask whether two values match.",
  ],
  [
    15,
    "Compare Size and Boundaries",
    ["C_ORDERING"],
    "Use comparison signs to check a boundary.",
  ],
  [
    16,
    "Choose Between Two Paths",
    ["C_IF_ELSE"],
    "Choose one of two paths with if and else.",
  ],
  [17, "Choose Among Three Paths", ["C_ELIF"], "Use elif for a middle choice."],
  [
    18,
    "Checkpoint: Trail Gate",
    [],
    "Classify a visitor's trail access from a name and age.",
  ],
  [
    19,
    "Update a Number in Place",
    ["C_NAME_AUG_ASSIGN"],
    "Use += or -= to update a stored number.",
  ],
  [
    20,
    "Repeat While Something Is True",
    ["C_WHILE_LOOP"],
    "Repeat an indented step while its condition is true.",
  ],
  [
    21,
    "Visit a Number Sequence",
    ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"],
    "Visit every number from range(stop).",
  ],
  [
    22,
    "Choose Where a Range Starts and Steps",
    ["C_RANGE_MULTI_ARGUMENT"],
    "Choose the start, stop, and step of a range.",
  ],
  [
    23,
    "Keep a Running Total",
    [],
    "Start a total, update it in a loop, and use it after the loop.",
  ],
  [
    24,
    "Checkpoint: Expedition Counter",
    [],
    "Count down and report a calculated total.",
  ],
  [
    25,
    "Make a List",
    ["C_LIST_LITERAL"],
    "Make an ordered list with square brackets and commas.",
  ],
  [26, "Count List Items", ["C_LEN"], "Use len() to count items in a list."],
  [
    27,
    "Pick an Item by Position",
    ["C_LIST_INDEX"],
    "Use a list position to read one item.",
  ],
  [
    28,
    "Add an Item",
    ["C_LIST_APPEND"],
    "Use append() to add one item to a list.",
  ],
  [29, "Visit Every List Item", [], "Use a for loop to visit each list item."],
  [
    30,
    "Checkpoint: Supply Manifest",
    [],
    "Add a supplied item and print a list summary.",
  ],
  [
    31,
    "Label Values in a Dictionary",
    ["C_DICT_LITERAL"],
    "Store labelled values in a dictionary.",
  ],
  [
    32,
    "Look Up a Dictionary Value",
    ["C_DICT_LOOKUP"],
    "Read a dictionary value with its quoted key.",
  ],
  [
    33,
    "Change a Dictionary Value",
    ["C_DICT_UPDATE"],
    "Update the value stored for a dictionary key.",
  ],
  [
    34,
    "Visit Dictionary Keys",
    ["C_DICT_ITERATION"],
    "Visit each key in a dictionary.",
  ],
  [
    35,
    "Visit Dictionary Key-Value Pairs",
    ["C_TUPLE_UNPACK", "C_DICT_ITEMS"],
    "Use items() to visit a key and value together.",
  ],
  [
    36,
    "Checkpoint: Explorer Record",
    [],
    "Build, update, and print a labelled explorer record.",
  ],
  [
    37,
    "Pack and Unpack a Tuple",
    ["C_TUPLE_LITERAL"],
    "Keep fixed ordered values in a tuple and unpack them.",
  ],
  [
    38,
    "Keep Unique Values in a Set",
    ["C_SET_LITERAL"],
    "Use a set when repeated values should appear once.",
  ],
  [
    39,
    "Ask Whether a Collection Contains a Value",
    ["C_MEMBERSHIP"],
    "Use in and not in to ask whether a value is present.",
  ],
  [
    40,
    "Use Membership with Different Collections",
    [],
    "Use membership with lists, sets, and dictionary keys.",
  ],
  [
    41,
    "Choose a Collection for the Job",
    [],
    "Choose a list, dictionary, tuple, or set for a data shape.",
  ],
  [
    42,
    "Checkpoint: Route Tags",
    [],
    "Organize coordinates and unique route tags.",
  ],
  [
    43,
    "Define and Call a Function",
    ["C_FUNCTION", "C_NO_ARGUMENT_CALL"],
    "Define a named function, then call it.",
  ],
  [
    44,
    "Receive a Value with a Parameter",
    ["C_FUNCTION_PARAMETERS"],
    "Give a function a parameter it can use inside.",
  ],
  [
    45,
    "Supply Arguments to a Function",
    ["C_POSITIONAL_ARGUMENTS"],
    "Supply an argument in the order a function expects.",
  ],
  [
    46,
    "Return a Result",
    ["C_RETURN"],
    "Return a result to the code that called a function.",
  ],
  [
    47,
    "Provide a Default Argument",
    ["C_DEFAULT_PARAMETERS"],
    "Give a function a default value that a caller can replace.",
  ],
  [
    48,
    "Checkpoint: Route Analyzer",
    [],
    "Build a reusable route analysis function.",
  ],
  [
    49,
    "Read an Error Message",
    [],
    "Read a friendly error and repair the named problem.",
  ],
  [
    50,
    "Catch Division by Zero",
    ["C_TRY_EXCEPT", "C_ZERO_DIVISION_ERROR"],
    "Handle division by zero with a targeted fallback.",
  ],
  [
    51,
    "Catch Number Conversion Errors",
    ["C_VALUE_ERROR"],
    "Handle text that cannot become a number.",
  ],
  [
    52,
    "Build a Safe Converter",
    [],
    "Return a dependable fallback when conversion fails.",
  ],
  [53, "Stop Early for Invalid Data", [], "Return early when data is invalid."],
  [
    54,
    "Checkpoint: Safe Score",
    [],
    "Build a safe average that returns a number or invalid.",
  ],
  [
    55,
    "Open a File Safely",
    ["C_WITH_OPEN"],
    "Open a named virtual file safely before working inside it.",
  ],
  [
    56,
    "Write Text to an Open File",
    ["C_FILE_WRITE"],
    "Write text to a safely opened file.",
  ],
  [
    57,
    "Put Lines in a Text File",
    ["C_NEWLINE_ESCAPE"],
    "Use \\n to put values on separate file lines.",
  ],
  [58, "Read a Whole File", ["C_FILE_READ"], "Read all text from a file."],
  [
    59,
    "Read a File One Line at a Time",
    ["C_FILE_ITERATION"],
    "Visit each line in an opened file.",
  ],
  [
    60,
    "Remove Line Endings with strip()",
    ["C_STRIP"],
    "Use strip() to remove line endings before use.",
  ],
  [
    61,
    "Checkpoint: Score Log",
    [],
    "Write valid score lines, read them, and return their total.",
  ],
  [
    62,
    "Import a Module",
    ["C_IMPORT_MODULE"],
    "Import a module to make its toolbox available.",
  ],
  [
    63,
    "Call math.sqrt()",
    ["C_MATH_SQRT"],
    "Use math.sqrt() to find a square root.",
  ],
  [
    64,
    "Round Up with math.ceil()",
    ["C_MATH_CEIL"],
    "Use math.ceil() to round a value upward.",
  ],
  [
    65,
    "Reset a Random Sequence",
    ["C_RANDOM_SEED"],
    "Seed random so a result can be repeated.",
  ],
  [
    66,
    "Choose a Random Whole Number",
    ["C_RANDOM_RANDINT"],
    "Use randint() with inclusive lower and upper bounds.",
  ],
  [
    67,
    "Checkpoint: Expedition Planner",
    [],
    "Plan distance, trips, and a repeatable die roll.",
  ],
  [
    68,
    "Import One Tool",
    ["C_IMPORT_FROM_MEAN"],
    "Import mean from statistics when you need one tool.",
  ],
  [
    69,
    "Give an Imported Tool a Short Name",
    ["C_IMPORT_ALIAS"],
    "Use as to give an imported tool a clear short name.",
  ],
  [
    70,
    "Combine Module Results in a Function",
    [],
    "Combine an average and upward rounding in one function.",
  ],
  [
    71,
    "Choose a Repeatable List Item",
    [],
    "Use a seeded valid index to choose one list item.",
  ],
  [
    72,
    "Checkpoint: Mission Forecast",
    [],
    "Return a rounded average and repeatable selected value.",
  ],
  [
    73,
    "Define a Class",
    ["C_CLASS_DEF"],
    "Define a class with a name and an indented body.",
  ],
  [
    74,
    "Make an Object from a Class",
    ["C_CLASS_INSTANTIATION"],
    "Call a class to make a new object.",
  ],
  [
    75,
    "Run Setup with __init__",
    ["C_INIT", "C_SELF"],
    "Use __init__ and self when a new object is made.",
  ],
  [
    76,
    "Store Data on an Object",
    ["C_PUBLIC_ATTRIBUTE"],
    "Store a parameter on the current object.",
  ],
  [
    77,
    "Read Data from an Object",
    [],
    "Use dot access to read an object's stored data.",
  ],
  [
    78,
    "Checkpoint: Explorer Card Class",
    [],
    "Construct an explorer and print its stored fields.",
  ],
  [
    79,
    "Give an Object a Method",
    ["C_INSTANCE_METHOD"],
    "Give an object a method it can call.",
  ],
  [
    80,
    "Give a Method More Information",
    [],
    "Supply a value to a method after self.",
  ],
  [
    81,
    "Return Data from a Method",
    [],
    "Return object data from a method instead of printing it.",
  ],
  [
    82,
    "Change an Object's State",
    ["C_ATTRIBUTE_AUG_ASSIGN"],
    "Update an object's stored value and observe it later.",
  ],
  [
    83,
    "Keep Objects Independent",
    [],
    "Show that two objects keep separate state.",
  ],
  [
    84,
    "Checkpoint: Quest Pack Class",
    [],
    "Build independent inventories with methods and state.",
  ],
  [
    85,
    "Project: Parse Quantities",
    [],
    "Build a safe boundary function for positive quantity text.",
  ],
  [
    86,
    "Project: Build QuestPack",
    [],
    "Add a class-owned inventory and total methods.",
  ],
  [
    87,
    "Project: Load Entries",
    [],
    "Load entries with tuple unpacking and guarded updates.",
  ],
  [
    88,
    "Project: Save a Report",
    [],
    "Write a deterministic report to a virtual file.",
  ],
  [
    89,
    "Final Checkpoint: Quest Pack Tracker",
    [],
    "Orchestrate the parser, model, loader, and reporter.",
  ],
];

function authoredEntry([id, title, introducedConcepts, objective]) {
  const checkpoint = [
    6, 12, 18, 24, 30, 36, 42, 48, 54, 61, 67, 72, 78, 84, 89,
  ].includes(id);
  const project = id >= 85;
  return authoredLevel({
    id,
    title,
    objective,
    introducedConcepts,
    what: objective,
    symbols:
      checkpoint || project
        ? []
        : [
            {
              code: title.split(" ")[0],
              meaning: "The next small code idea for this mission.",
            },
          ],
    example: {
      code: 'print("Trail example")',
      stdout: "Trail example",
      explanation:
        "This short example shows a result before you build your own.",
    },
    why: "This prepares a useful part of the next trail mission.",
    brief: objective,
    starter: 'print("change me")',
    criteria: [
      "Use the named idea from this mission.",
      "Run your code and check its result.",
    ],
    hints: [
      "Read the small example first.",
      "Change one part at a time.",
      "Check the result against the mission.",
    ],
    success: "Mission complete. The next trail step is unlocked.",
    allowedTools: checkpoint ? ["Earlier tools from this unit"] : [],
  });
}

export const levelsByUnit = Object.freeze(
  [
    [13, 18],
    [19, 24],
    [25, 30],
    [31, 36],
    [37, 42],
    [43, 48],
    [49, 54],
    [55, 61],
    [62, 67],
    [68, 72],
    [73, 78],
    [79, 84],
    [85, 89],
  ].map(([start, end]) =>
    Object.freeze(
      entries.filter(([id]) => id >= start && id <= end).map(authoredEntry),
    ),
  ),
);

export const validationsByUnit = Object.freeze(
  levelsByUnit.map((unitLevels) =>
    Object.freeze(unitLevels.map(({ id }) => authoredValidation(id, ""))),
  ),
);
