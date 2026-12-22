const SYNTAX = {
  C_PRINT: [
    "print(value)",
    "Shows a value in the output. Use commas to show several.",
  ],
  C_STRING_LITERAL: ['"text"', "Text. It always goes in quotes."],
  C_INTEGER_LITERAL: ["42", "A whole number. Do not use commas inside it."],
  C_DECIMAL_LITERAL: ["3.5", "A decimal number, called a float."],
  C_NAME: ["name", "Gives you the value stored under that name."],
  C_ASSIGNMENT: [
    "name = value",
    "Stores the value on the right under the name on the left.",
  ],
  C_ADD_SUB: ["+ and -", "Add and subtract."],
  C_COMMENT: ["# explanation", "A note for people. Python skips it."],
  C_INPUT: ["input()", "Reads one line that you type, as text."],
  C_INT_CONVERSION: ["int(text)", "Turns text into a whole number."],
  C_FLOAT_CONVERSION: ["float(text)", "Turns text into a decimal number."],
  C_MULT_DIV_GROUP: [
    "* / ( )",
    "Multiply, divide, and choose what happens first.",
  ],
  C_FLOOR_DIVISION: ["//", "Divides and keeps only the whole part."],
  C_MODULO: ["%", "Gives what is left over after dividing."],
  C_POWER: ["**", "To the power of. `** 0.5` gives a square root."],
  C_F_STRING: ['f"{value}"', "Puts a value inside text."],
  C_NUMBER_FORMAT: [
    ":.2f / :.2e",
    "Shows two decimals, or a short scientific form.",
  ],
  C_STR: ["str(value)", "Turns a value into text."],
  C_TYPE: ["type(value)", "Tells you what kind of value it is."],
  C_NEWLINE_ESCAPE: ["\\n", "Starts a new line inside text."],
  C_EQUALITY: ["== and !=", "Is the same as, and is not the same as."],
  C_BOOLEAN_LITERAL: [
    "True / False",
    "Yes and no in Python. No quotes, capital first letter.",
  ],
  C_ORDERING: ["< <= > >=", "Less than, at most, more than, at least."],
  C_BOOLEAN_AND: ["and", "True when both sides are true."],
  C_BOOLEAN_OR: ["or", "True when at least one side is true."],
  C_BOOLEAN_NOT: ["not", "Flips True and False."],
  C_IF_ELSE: [
    "if / else",
    "Runs one block when the condition is true, and the other when it is not.",
  ],
  C_ELIF: ["elif", "Another check, tried only when the ones above were false."],
  C_WHILE_LOOP: ["while condition:", "Repeats while the condition is true."],
  C_NAME_AUG_ASSIGN: ["+= / -=", "Adds to a variable, or takes away from it."],
  C_FOR_LOOP: ["for item in values:", "Goes through the values one by one."],
  C_RANGE_ONE_ARGUMENT: [
    "range(stop)",
    "Numbers from 0 up to, but not including, stop.",
  ],
  C_RANGE_MULTI_ARGUMENT: [
    "range(start, stop)",
    "Numbers from start up to, but not including, stop.",
  ],
  C_LIST_LITERAL: ["[a, b, c]", "A list: many values in order."],
  C_LEN: ["len(values)", "Counts the items in a list, or the letters in text."],
  C_LIST_INDEX: ["values[0]", "Gets the first item. Positions start at 0."],
  C_LIST_UPDATE: [
    "values[index] = item",
    "Replaces the item at that position.",
  ],
  C_LIST_APPEND: [
    "values.append(item)",
    "Adds an item to the end of the list.",
  ],
  F_LIST_ITERATION: [
    "for item in items:",
    "Goes through a list one item at a time.",
  ],
  C_UPPER: ["text.upper()", "Gives the text in capital letters."],
  C_LOWER: ["text.lower()", "Gives the text in small letters."],
  C_STRIP: ["text.strip()", "Removes spaces at the start and end."],
  C_SPLIT: ['text.split(",")', "Cuts text at each comma and gives a list."],
  C_FUNCTION: [
    "def name(...):",
    "Names a block of code so you can use it again.",
  ],
  C_NO_ARGUMENT_CALL: ["name()", "Runs the function."],
  C_FUNCTION_PARAMETERS: ["def name(value):", "A function that takes a value."],
  C_POSITIONAL_ARGUMENTS: ["name(first, second)", "Passes values in order."],
  C_RETURN: ["return value", "Sends an answer back and ends the function."],
  C_DEFAULT_PARAMETERS: [
    'def label(name, role="learner"):',
    'Uses "learner" when you do not pass a role.',
  ],
  C_DICT_LITERAL: [
    '{"key": value}',
    "A dictionary: values stored under names.",
  ],
  C_DICT_LOOKUP: ['record["key"]', "Gets the value stored under that key."],
  C_DICT_UPDATE: ['record["key"] = value', "Adds a key, or changes its value."],
  C_MEMBERSHIP: ["in / not in", "Checks whether a value is there."],
  C_DICT_ITERATION: [
    "for key in record:",
    "Goes through the keys of a dictionary.",
  ],
  C_DICT_ITEMS: ["record.items()", "Gives each key together with its value."],
  C_TUPLE_UNPACK: ["first, second = pair", "Gives each part its own name."],
  C_TUPLE_LITERAL: [
    "(first, second)",
    "A tuple: a small group that does not change.",
  ],
  C_SET_LITERAL: ['{"map", "rope"}', "A set: keeps each value only once."],
  C_TRY_EXCEPT: [
    "try / except",
    "Tries some code, and says what to do if it fails.",
  ],
  C_VALUE_ERROR: ["except ValueError:", "Runs when text is not a number."],
  C_ZERO_DIVISION_ERROR: [
    "except ZeroDivisionError:",
    "Runs when you divide by zero.",
  ],
  C_WITH_OPEN: [
    'with open("name.txt", "w") as file:',
    "Opens a file to write in, then closes it for you.",
  ],
  C_FILE_WRITE: [
    "file.write(text)",
    "Writes text to the file. Add `\\n` yourself.",
  ],
  C_FILE_READ: ["file.read()", "Gives you all the text in the file."],
  C_PRINT_OPTIONS: [
    'print(text, end="")',
    "Prints without starting a new line after it.",
  ],
  C_FILE_ITERATION: [
    "for line in file:",
    "Goes through a file one line at a time.",
  ],
  C_FILE_APPEND: [
    'open("log.txt", "a")',
    "Opens a file to add to the end of it.",
  ],
  C_IMPORT_MODULE: ["import math", "Brings in extra number tools."],
  C_MATH_SQRT: ["math.sqrt(value)", "Gives the square root."],
  C_MATH_CEIL: ["math.ceil(value)", "Rounds up to a whole number."],
  C_RANDOM_SEED: [
    "random.seed(number)",
    "Makes the random numbers the same every time.",
  ],
  C_RANDOM_RANDINT: [
    "random.randint(low, high)",
    "Picks a whole number from low to high.",
  ],
  C_IMPORT_FROM_MEAN: [
    "from statistics import mean",
    "Brings in a tool that finds the average.",
  ],
  C_IMPORT_ALIAS: [
    "from statistics import mean as average",
    "Brings in a tool under a name you choose.",
  ],
  C_CLASS_DEF: ["class Name:", "Describes a kind of object."],
  C_CLASS_INSTANTIATION: ["object_name = ClassName()", "Makes a new object."],
  C_INIT: [
    "def __init__(self, ...):",
    "Runs by itself when you make an object.",
  ],
  C_SELF: ["self", "The object itself, inside its own methods."],
  C_PUBLIC_ATTRIBUTE: ["self.name = name", "Stores a value on this object."],
  F_ATTRIBUTE_READ: ["object.name", "Reads a value stored on an object."],
  C_INSTANCE_METHOD: [
    "object.method()",
    "Runs a function that belongs to the object.",
  ],
  F_INSTANCE_METHOD_RETURN: ["return self.value", "Sends a stored value back."],
  F_INSTANCE_METHOD_PARAMETERS: [
    "def add(self, amount):",
    "A method that takes a value after self.",
  ],
  C_ATTRIBUTE_AUG_ASSIGN: [
    "self.count += amount",
    "Adds to a value stored on the object.",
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
