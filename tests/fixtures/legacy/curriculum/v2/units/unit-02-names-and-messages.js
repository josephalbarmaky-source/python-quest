import { authoredLevel as level } from "../authoring.js";

const symbol = (code, meaning) => ({ code, meaning });
const example = (code, stdout, explanation) => ({ code, stdout, explanation });

export default [
  level({
    id: 7,
    title: "Name and Update a Value",
    objective: "Store a value, use it, then update the same name.",
    introducedConcepts: ["C_NAME", "C_ASSIGNMENT"],
    what: "A variable is like a labeled box. = puts a value in the box, and another = can replace it later.",
    symbols: [
      symbol("direction", "The name you choose."),
      symbol("=", "Stores the value on the right under the name on the left."),
    ],
    example: example(
      'direction = "east"\nprint(direction)\ndirection = "west"\nprint(direction)',
      "east\nwest",
      "The second assignment changes what direction stores.",
    ),
    why: "Names make a program easier to change and reuse.",
    brief:
      "Store and print north, update direction to south, then print it again.",
    starter:
      'direction = "north"\nprint(direction)\n# Change direction, then print it again.',
    criteria: [
      "Store north in direction and print the name.",
      "Update direction to south.",
      "Print direction again so south appears second.",
    ],
    hints: [
      'Add direction = "south" after the first print.',
      "Use the same variable name on both print lines.",
      "Your output needs north, then south.",
    ],
    success: "Your first named value is packed.",
  }),
  level({
    id: 8,
    title: "Inspect and Convert Values",
    objective: "Use type() to inspect a value and str() to make text from it.",
    introducedConcepts: ["C_TYPE", "C_STR"],
    what: "Every value has a kind. type() shows the kind; str() makes a text version you can use in a message.",
    symbols: [
      symbol("type(value)", "Shows what kind of value it is."),
      symbol("str(value)", "Makes a text version of a value."),
    ],
    example: example(
      "steps = 4\nprint(type(steps))\ntext_steps = str(steps)\nprint(text_steps)",
      "<class 'int'>\n4",
      "type() reports an integer, and str() makes the printable text 4.",
    ),
    why: "Knowing a value's kind helps you choose what to do with it, and text conversion helps build messages.",
    brief:
      "Show the kind of score, convert score to text, then print that text.",
    starter:
      "score = 7\nprint(type(score))\ntext_score = score\nprint(text_score)",
    criteria: [
      "Use type(score) in the first print.",
      "Use str(score) when storing text_score.",
      "Print text_score on the second line.",
    ],
    hints: [
      "Keep score as the number 7.",
      "Wrap score with str(...).",
      "Only the text_score assignment needs changing.",
    ],
    success: "You can inspect a value and make a text copy.",
  }),
  level({
    id: 9,
    title: "Place One Value in Text",
    objective: "Use one f-string to place a stored value inside text.",
    introducedConcepts: ["C_F_STRING"],
    what: "An f-string starts with f before its opening quote. Braces hold the name whose value should appear in the text.",
    symbols: [
      symbol("f", "Turns the quoted text into an f-string."),
      symbol('" "', "The surrounding quotes hold the message."),
      symbol("{", "Starts a place for a value."),
      symbol("}", "Ends that place."),
      symbol("name", "The stored value inside the braces."),
    ],
    example: example(
      'name = "Ari"\nprint("Guide: name")\nprint(f"Guide: {name}")',
      "Guide: name\nGuide: Ari",
      "Without f, name is ordinary text. With f, braces insert the stored value.",
    ),
    why: "A message can stay readable while its value changes.",
    brief: "Store Mira in name and print Guide: Mira with one f-string.",
    starter: 'name = "Mira"\nprint("Guide: name")',
    criteria: [
      "Put f before the opening quote.",
      "Use quotes around the message.",
      "Put { and } around name.",
      "Print Guide: Mira.",
    ],
    hints: [
      "Add f before the first quote.",
      "Replace name text with {name}.",
      'Use print(f"Guide: {name}").',
    ],
    success: "Your message now uses its stored value.",
  }),
  level({
    id: 10,
    title: "Change Letter Case",
    objective: "Make uppercase and lowercase versions of stored text.",
    introducedConcepts: ["C_UPPER", "C_LOWER"],
    what: ".upper() makes a new all-capitals version of text. .lower() makes a new lowercase version.",
    symbols: [
      symbol("text.upper()", "Makes an uppercase copy."),
      symbol("text.lower()", "Makes a lowercase copy."),
    ],
    example: example(
      'signal = "Trail Ready"\nprint(signal.upper())\nprint(signal.lower())',
      "TRAIL READY\ntrail ready",
      "The original text stays stored while each method makes a changed copy.",
    ),
    why: "Case changes help normalize labels or make a short signal stand out.",
    brief: "Print TRAIL READY, then trail ready, from the stored signal.",
    starter: 'signal = "Trail Ready"\nprint(signal)\nprint(signal)',
    criteria: [
      "Call signal.upper() for the first print.",
      "Call signal.lower() for the second print.",
      "Keep the original mixed-case signal stored once.",
    ],
    hints: [
      "A text method goes after the name and a dot.",
      "upper and lower use empty parentheses.",
      "Change only what is inside each print().",
    ],
    success: "You can make consistent uppercase and lowercase text.",
  }),
  level({
    id: 11,
    title: "Ask for Text",
    objective: "Ask a person for text and store their reply.",
    introducedConcepts: ["C_INPUT"],
    what: "input() pauses for a reply and gives your program the text that was typed. Store that reply in a name.",
    symbols: [
      symbol("input", "Asks for typed text."),
      symbol("()", "Runs the input instruction."),
      symbol("name =", "Stores the reply under name."),
    ],
    example: example(
      'name = input()\nprint(f"Hello, {name}")',
      "Hello, Ari",
      "The reply becomes the value stored in name.",
    ),
    why: "Input lets one program respond to different people.",
    brief: "Ask for a name, then print Hello, followed by that name.",
    starter: 'name = input()\nprint("change me")',
    criteria: [
      "Use input() once.",
      "Store the reply in name.",
      "Use name in an f-string greeting.",
    ],
    hints: [
      "Keep name = input().",
      "Put name inside braces.",
      'The message can be f"Hello, {name}".',
    ],
    success: "Your program can now greet a real person.",
  }),
  level({
    id: 12,
    title: "Checkpoint: Welcome Card",
    objective: "Ask for a name and make a stored, formatted welcome card.",
    what: "This checkpoint combines values, f-strings, and input that you have already practiced.",
    symbols: [],
    example: example(
      'name = input()\nrole = "navigator"\ncamp = "Pine"\nprint(f"{name} is the {role} at {camp}")',
      "Mira is the navigator at Pine",
      "The stored reply and stored labels join in one f-string.",
    ),
    why: "A small program feels personal when it uses a person's reply.",
    brief:
      "Ask for a name. Store navigator in role and Pine in camp. Print NAME is the navigator at Pine with one f-string.",
    starter:
      'name = input()\nrole = "navigator"\ncamp = "Pine"\nprint("change me")',
    criteria: [
      "Read one name with input().",
      "Store role and camp.",
      "Use one f-string with all three names.",
    ],
    hints: [
      "Do not type Mira into your final message.",
      "Use {name}, {role}, and {camp}.",
      "Keep the words is the and at inside the quotes.",
    ],
    success: "Message Maker badge earned. Your welcome card is ready.",
    allowedTools: ["variables", "=", "input()", "print()", "f-strings"],
  }),
];
