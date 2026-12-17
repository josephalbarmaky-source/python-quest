import { authoredLevel as level } from "../authoring.js";

const symbol = (code, meaning) => ({ code, meaning });
const example = (code, stdout, explanation) => ({ code, stdout, explanation });

export default [
  level({
    id: 13,
    title: "Turn Number Text into a Number",
    objective: "Convert a typed whole number before using it as a number.",
    introducedConcepts: ["C_INT_CONVERSION"],
    what: "input() gives text, even when a person types digits. int(...) turns whole-number text into a number Python can use.",
    symbols: [
      symbol("int", "Converts whole-number text."),
      symbol("input()", "Reads the typed text."),
      symbol("age =", "Stores the converted number."),
    ],
    example: example(
      "steps = int(input())\nprint(steps + 1)",
      "8",
      "Typing 7 becomes the number 7 before Python adds one.",
    ),
    why: "A number must be a number before you can compare or calculate with it.",
    brief: "Read a number of trail tokens and print that number plus 1.",
    starter: "tokens = int(input())\nprint(tokens)",
    criteria: [
      "Read one reply with input().",
      "Wrap input() in int(...).",
      "Print tokens + 1.",
    ],
    hints: [
      "Keep input() inside int(...).",
      "Store the result in tokens.",
      "Use print(tokens + 1).",
    ],
    success: "Your typed number is ready for the trail.",
  }),
  level({
    id: 14,
    title: "Ask Whether Values Match",
    objective: "Use == to choose whether two values are the same.",
    introducedConcepts: ["C_EQUALITY"],
    what: "Two equals signs, ==, ask a question. Python answers True when both values match and False when they do not.",
    symbols: [
      symbol("==", "Asks whether values match."),
      symbol("True", "The answer when they do."),
      symbol("False", "The answer when they do not."),
    ],
    example: example(
      'code = "map"\nprint(code == "map")',
      "True",
      "The stored text matches the text on the right.",
    ),
    why: "Programs need small yes-or-no questions before they can make decisions.",
    brief: "Read a trail word and print whether it exactly matches map.",
    starter: "word = input()\nprint(word)",
    criteria: [
      "Read one word.",
      "Use ==, not =, in the question.",
      'Print the result of word == "map".',
    ],
    hints: [
      "= stores a value; == asks a question.",
      "Keep map in quotes.",
      'Put word == "map" inside print().',
    ],
    success: "You can now ask Python a matching question.",
  }),
  level({
    id: 15,
    title: "Combine Comparisons",
    objective: "Use and and or to combine small yes-or-no comparisons.",
    introducedConcepts: ["C_ORDERING", "C_BOOLEAN_AND", "C_BOOLEAN_OR"],
    what: "and is True only when both questions are True. or is True when either question is True.",
    symbols: [
      symbol("and", "Requires both questions to be True."),
      symbol("or", "Requires at least one question to be True."),
      symbol(">=", "Checks whether a number reaches a boundary."),
    ],
    example: example(
      'age = 20\npass_word = "yes"\nprint(age >= 18 and pass_word == "yes")\nprint(age < 18 or pass_word != "yes")',
      "True\nFalse",
      "The first line has two True questions; the second has no True question.",
    ),
    why: "Real decisions often depend on more than one small check.",
    brief:
      "Read an age and pass reply. Print the allowed check with and, then the blocked check with or.",
    starter:
      "age = int(input())\npass_word = input()\nprint(age >= 18)\nprint(age < 18)",
    criteria: [
      'Print age >= 18 and pass_word == "yes" first.',
      'Print age < 18 or pass_word != "yes" second.',
      "Use both and and or.",
    ],
    hints: [
      "Add the pass question after and on the first print line.",
      "Use != yes after or on the second line.",
      "Keep each combined question inside print().",
    ],
    success: "You can combine checks without losing their meaning.",
  }),
  level({
    id: 16,
    title: "Choose Between Two Paths",
    objective: "Use if and else to print one of two messages.",
    introducedConcepts: ["C_IF_ELSE"],
    what: "if runs its indented block when its question is True. else runs when the question is False. The colon starts each block.",
    symbols: [
      symbol("if", "Starts the True path."),
      symbol("else", "Starts the other path."),
      symbol(":", "Starts an indented block."),
      symbol("indent", "Spaces that belong to the path."),
    ],
    example: example(
      'ready = input()\nif ready == "yes":\n    print("Go")\nelse:\n    print("Wait")',
      "Go",
      "Typing yes runs the first indented line.",
    ),
    why: "A decision lets the same program respond to different replies.",
    brief: "Read yes or no. Print Open for yes; otherwise print Closed.",
    starter: "answer = input()\n# Add an if / else decision here.",
    criteria: [
      'Use if answer == "yes":.',
      'Indent print("Open") below if.',
      "Use else to print Closed for every other reply.",
    ],
    hints: [
      "The if line ends with a colon.",
      "Use four spaces before each print.",
      "else: has its own colon.",
    ],
    success: "Two paths are now under control.",
  }),
  level({
    id: 17,
    title: "Choose Among Three Paths",
    objective: "Use elif for a middle decision.",
    introducedConcepts: ["C_ELIF"],
    what: "elif means else if. It asks another question only when the earlier if was False.",
    symbols: [
      symbol("elif", "Adds a middle question."),
      symbol("if", "Checks the first path."),
      symbol("else", "Catches every remaining path."),
    ],
    example: example(
      'score = int(input())\nif score < 5:\n    print("low")\nelif score < 10:\n    print("middle")\nelse:\n    print("high")',
      "middle",
      "A score of 7 skips low and matches the middle boundary.",
    ),
    why: "Several clear branches are easier to read than tangled decisions.",
    brief: "Read a score. Print low below 5, middle below 10, otherwise high.",
    starter: "score = int(input())\n# Add if, elif, and else branches.",
    criteria: [
      "Use if score < 5.",
      "Use elif score < 10.",
      "Print low, middle, or high in the matching branch.",
    ],
    hints: [
      "Check the smallest boundary first.",
      "elif belongs at the same left edge as if.",
      "else needs no question.",
    ],
    success: "You can route three different outcomes.",
  }),
  level({
    id: 18,
    title: "Checkpoint: Trail Gate",
    objective: "Classify a visitor from their name and age.",
    what: "This checkpoint combines input, int(), comparisons, and an if / elif / else chain you have already practiced.",
    symbols: [],
    example: example(
      'name = input()\nage = int(input())\nif age < 13:\n    print(f"{name}: apprentice")\nelif age < 18:\n    print(f"{name}: scout")\nelse:\n    print(f"{name}: explorer")',
      "Mia: apprentice",
      "The first matching age boundary chooses the visitor's trail role.",
    ),
    why: "A complete decision program can turn two small replies into a useful result.",
    brief:
      "Read a name and age. Print NAME: apprentice below 13, scout from 13 through 17, or explorer from 18 onward.",
    starter:
      "name = input()\nage = int(input())\n# Classify this visitor with if / elif / else.",
    criteria: [
      "Read name and age in that order.",
      "Use age < 13 and age < 18 as the two boundaries.",
      "Use one f-string in each branch with NAME: role.",
    ],
    hints: [
      "The youngest group is checked first.",
      "A 13-year-old is a scout, so use < 13 for apprentice.",
      'Use f"{name}: scout" for the middle path.',
    ],
    success: "Path Chooser badge earned. The trail gate knows each visitor.",
    allowedTools: [
      "variables",
      "input()",
      "int()",
      "comparisons",
      "if / elif / else",
      "f-strings",
    ],
  }),
];
