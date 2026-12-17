const SYNTAX = {
  C_PRINT: [
    "print(value)",
    "Show a value in the output. Separate multiple values with commas.",
  ],
  C_STRING_LITERAL: [
    '"text"',
    "Matching quotes make a text value; a quoted name is not a variable lookup.",
  ],
  C_INTEGER_LITERAL: [
    "42",
    "A whole-number value, written without thousands separators.",
  ],
  C_DECIMAL_LITERAL: [
    "3.5",
    "A float value, which can contain a fractional part.",
  ],
  C_NAME: ["name", "A name retrieves the value most recently stored under it."],
  C_ASSIGNMENT: [
    "name = value",
    "Evaluate the right side, then store that value under the name on the left.",
  ],
  C_ADD_SUB: [
    "+ and -",
    "Add or subtract numeric values. Their order matters for subtraction.",
  ],
  C_COMMENT: [
    "# explanation",
    "A comment explains the code to a reader and is not executed.",
  ],
  C_INPUT: [
    "input()",
    "Read the next entered line as text. A prompt is optional.",
  ],
  C_INT_CONVERSION: ["int(text)", "Convert whole-number text to an integer."],
  C_FLOAT_CONVERSION: [
    "float(text)",
    "Convert numeric text to a float without losing its decimal part.",
  ],
  C_MULT_DIV_GROUP: [
    "* / ( )",
    "Multiply, divide, or group expressions to control evaluation order.",
  ],
  C_FLOOR_DIVISION: [
    "//",
    "Find the floor quotient; for nonnegative values, count complete groups.",
  ],
  C_MODULO: ["%", "Find the remainder after division."],
  C_POWER: [
    "**",
    "Raise a value to a power; **0.5 gives a square root of a nonnegative value.",
  ],
  C_F_STRING: [
    'f"{value}"',
    "Insert an expression value into text using braces.",
  ],
  C_NUMBER_FORMAT: [
    ":.2f / :.2e",
    "Choose exact display precision: fixed decimal or scientific notation.",
  ],
  C_STR: [
    "str(value)",
    "Convert a value to text for display or concatenation.",
  ],
  C_TYPE: ["type(value)", "Inspect the type of a value while debugging."],
  C_NEWLINE_ESCAPE: ["\\n", "Represent a newline inside a string."],
  C_EQUALITY: [
    "== and !=",
    "Compare equality or inequality; do not confuse == with assignment =.",
  ],
  C_BOOLEAN_LITERAL: [
    "True / False",
    "Python's two Boolean values are capitalised and unquoted.",
  ],
  C_ORDERING: [
    "< <= > >=",
    "Compare numeric order, including or excluding an endpoint.",
  ],
  C_BOOLEAN_AND: ["and", "Both complete conditions must be true."],
  C_BOOLEAN_OR: ["or", "At least one complete condition must be true."],
  C_BOOLEAN_NOT: ["not", "Reverse the truth value of a condition."],
  C_IF_ELSE: ["if / else", "Run the indented branch selected by a condition."],
  C_ELIF: [
    "elif",
    "Test another condition only when earlier branches did not match.",
  ],
  C_WHILE_LOOP: [
    "while condition:",
    "Repeat while the condition is true; update the state so the loop can stop.",
  ],
  C_NAME_AUG_ASSIGN: [
    "+= / -=",
    "Update a name using its current numeric value.",
  ],
  C_FOR_LOOP: ["for item in values:", "Visit the supplied values in order."],
  C_RANGE_ONE_ARGUMENT: [
    "range(stop)",
    "Produce integers starting at zero and stopping before stop.",
  ],
  C_RANGE_MULTI_ARGUMENT: [
    "range(start, stop)",
    "Choose the first integer; the stop value is still excluded.",
  ],
  C_LIST_LITERAL: ["[a, b, c]", "Store an ordered, mutable collection."],
  C_LEN: [
    "len(values)",
    "Count the items in a collection or characters in text.",
  ],
  C_LIST_INDEX: ["values[0]", "Read an item at a zero-based position."],
  C_LIST_UPDATE: ["values[index] = item", "Replace one existing list entry."],
  C_LIST_APPEND: [
    "values.append(item)",
    "Add an item after the current last entry.",
  ],
  F_LIST_ITERATION: [
    "for item in items:",
    "Visit each actual list item without manually maintaining an index.",
  ],
  C_UPPER: ["text.upper()", "Return an uppercase copy of text."],
  C_LOWER: ["text.lower()", "Return a lowercase copy of text."],
  C_STRIP: [
    "text.strip()",
    "Remove edge whitespace while preserving interior spaces.",
  ],
  C_SPLIT: [
    'text.split(",")',
    "Return a list of fields separated by the supplied delimiter.",
  ],
  C_FUNCTION: [
    "def name(...):",
    "Define a reusable operation; its body runs when called.",
  ],
  C_NO_ARGUMENT_CALL: [
    "name()",
    "Call a function that needs no caller-supplied arguments.",
  ],
  C_FUNCTION_PARAMETERS: [
    "def name(value):",
    "Give a local name to a value supplied by the caller.",
  ],
  C_POSITIONAL_ARGUMENTS: [
    "name(first, second)",
    "Match supplied arguments to parameters from left to right.",
  ],
  C_RETURN: [
    "return value",
    "End this call and send a value back to its caller.",
  ],
  C_DEFAULT_PARAMETERS: [
    'def label(name, role="learner"):',
    "Use a default only when the caller omits that argument.",
  ],
  C_DICT_LITERAL: ['{"key": value}', "Associate meaningful keys with values."],
  C_DICT_LOOKUP: [
    'record["key"]',
    "Retrieve a dictionary value through its key.",
  ],
  C_DICT_UPDATE: [
    'record["key"] = value',
    "Add or replace one field without changing other keys.",
  ],
  C_MEMBERSHIP: [
    "in / not in",
    "Check whether a value belongs to a collection; dictionaries test keys.",
  ],
  C_DICT_ITERATION: [
    "for key in record:",
    "Visit dictionary keys in insertion order.",
  ],
  C_DICT_ITEMS: ["record.items()", "Visit dictionary key-value pairs."],
  C_TUPLE_UNPACK: [
    "first, second = pair",
    "Assign each item to its matching name; the counts must agree.",
  ],
  C_TUPLE_LITERAL: [
    "(first, second)",
    "Keep a fixed, ordered group of values.",
  ],
  C_SET_LITERAL: [
    '{"map", "rope"}',
    "Keep unique values without relying on positional order.",
  ],
  C_TRY_EXCEPT: [
    "try / except",
    "Handle a specific expected failure near the operation that can raise it.",
  ],
  C_VALUE_ERROR: [
    "except ValueError:",
    "Handle text that cannot be converted to the required numeric type.",
  ],
  C_ZERO_DIVISION_ERROR: [
    "except ZeroDivisionError:",
    "Handle division by zero without continuing the invalid calculation.",
  ],
  C_WITH_OPEN: [
    'with open("name.txt", "w") as file:',
    "Open a virtual file and close it automatically after the block.",
  ],
  C_FILE_WRITE: [
    "file.write(text)",
    "Store exactly this text; add newline characters explicitly when needed.",
  ],
  C_FILE_READ: ["file.read()", "Read the file contents as text."],
  C_PRINT_OPTIONS: [
    'print(text, end="")',
    "Control the text print appends, useful when text already ends with a newline.",
  ],
  C_FILE_ITERATION: [
    "for line in file:",
    "Read each file line in order, normally including its ending newline.",
  ],
  C_FILE_APPEND: [
    'open("log.txt", "a")',
    "Append after existing content instead of replacing it.",
  ],
  C_IMPORT_MODULE: [
    "import math",
    "Make the safe math module available by its module name.",
  ],
  C_MATH_SQRT: [
    "math.sqrt(value)",
    "Return the square root of a nonnegative number.",
  ],
  C_MATH_CEIL: [
    "math.ceil(value)",
    "Round upward to the smallest integer at least as large.",
  ],
  C_RANDOM_SEED: [
    "random.seed(number)",
    "Start a repeatable pseudo-random sequence.",
  ],
  C_RANDOM_RANDINT: [
    "random.randint(low, high)",
    "Draw an integer including either endpoint.",
  ],
  C_IMPORT_FROM_MEAN: [
    "from statistics import mean",
    "Import the arithmetic-mean function under a local name.",
  ],
  C_IMPORT_ALIAS: [
    "from statistics import mean as average",
    "Choose an alias for an imported function.",
  ],
  C_CLASS_DEF: [
    "class Name:",
    "Define a type with related attributes and behaviour.",
  ],
  C_CLASS_INSTANTIATION: [
    "object_name = ClassName()",
    "Create a new instance of a class.",
  ],
  C_INIT: [
    "def __init__(self, ...):",
    "Initialise state when a new instance is created.",
  ],
  C_SELF: ["self", "Refer to the current instance inside its methods."],
  C_PUBLIC_ATTRIBUTE: [
    "self.name = name",
    "Store a public value on this particular instance.",
  ],
  F_ATTRIBUTE_READ: ["object.name", "Read an attribute stored on the object."],
  C_INSTANCE_METHOD: [
    "object.method()",
    "Call behaviour defined by the object's class.",
  ],
  F_INSTANCE_METHOD_RETURN: [
    "return self.value",
    "Return a result from an instance method.",
  ],
  F_INSTANCE_METHOD_PARAMETERS: [
    "def add(self, amount):",
    "Receive method arguments after Python supplies self.",
  ],
  C_ATTRIBUTE_AUG_ASSIGN: [
    "self.count += amount",
    "Update this instance's state while retaining earlier changes.",
  ],
};
export function hasSyntax(feature) {
  return Object.hasOwn(SYNTAX, feature);
}

export function symbolsFor(mission) {
  const introduced = mission.intro.map((id) => SYNTAX[id]).filter(Boolean);
  const reminders = introduced.length
    ? introduced
    : mission.sourceFeatures
        .map((id) => SYNTAX[id])
        .filter(Boolean)
        .slice(-3);
  return reminders.map(([code, meaning]) => ({ code, meaning }));
}

export function toolsFor(mission) {
  return [
    ...new Set(
      mission.sourceFeatures.map((id) => SYNTAX[id]?.[0]).filter(Boolean),
    ),
  ];
}
