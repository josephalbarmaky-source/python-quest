import { authoredLevel as level } from "../authoring.js";

const symbol = (code, meaning) => ({ code, meaning });
const example = (code, stdout, explanation) => ({ code, stdout, explanation });

export default [
  level({
    id: 7,
    title: "Give a Value a Name",
    objective: "Store a value under a name and use that name later.",
    introducedConcepts: ["C_NAME", "C_ASSIGNMENT"],
    what: "A variable is a name attached to a value. One = stores a value so you can use the name later.",
    symbols: [
      symbol("direction", "The name you choose."),
      symbol("=", "Stores the value on the right under the name on the left."),
    ],
    example: example(
      'direction = "east"\nprint(direction)',
      "east",
      "The name holds the text until print() uses it.",
    ),
    why: "Names make a program easier to change and reuse.",
    brief: "Store north in direction, then print direction.",
    starter: 'direction = "change me"\nprint(direction)',
    criteria: [
      "Store north in direction.",
      "Print direction, not another copy of the text.",
    ],
    hints: [
      "Keep direction on the left of =.",
      "Put north in quotes on the right.",
      "Leave print(direction) in place.",
    ],
    success: "Your first named value is packed.",
  }),
  level({
    id: 8,
    title: "Reuse and Change a Variable",
    objective: "Use a stored value, then give the same name a new value.",
    what: "A name can be read more than once. A later = changes what that name stores.",
    symbols: [
      symbol("=", "Stores a new value."),
      symbol("name", "Reads the value currently stored under that name."),
    ],
    example: example(
      'camp = "Pine"\nprint(camp)\ncamp = "River"\nprint(camp)',
      "Pine\nRiver",
      "The second assignment replaces the earlier value.",
    ),
    why: "Programs often update a value as a situation changes.",
    brief:
      "Print the first camp, change camp to River, then print the new camp.",
    starter: 'camp = "Pine"\nprint(camp)\n# Change camp, then print it again.',
    criteria: [
      "Print Pine first.",
      "Change camp to River.",
      "Print River second.",
    ],
    hints: [
      'Use camp = "River" on a new line.',
      "The second print still uses camp.",
      "Your output needs two lines.",
    ],
    success: "You can reuse a name and update its value.",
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
    title: "Build a Message from Two Values",
    objective: "Place two stored values into one f-string.",
    what: "An f-string can have more than one pair of braces. Each pair can insert a different stored value.",
    symbols: [
      symbol("{name}", "Places the name value."),
      symbol("{role}", "Places the role value."),
    ],
    example: example(
      'name = "Ari"\nrole = "guide"\nprint(f"{name} is the {role}")',
      "Ari is the guide",
      "Each brace pair is replaced by the value of its name.",
    ),
    why: "Several values can make one clear sentence.",
    brief:
      "Print Mira is the navigator at Pine using name, role, and camp in one f-string.",
    starter:
      'name = "Mira"\nrole = "navigator"\ncamp = "Pine"\nprint("change me")',
    criteria: [
      "Use one f-string.",
      "Use name, role, and camp inside braces.",
      "Show exactly Mira is the navigator at Pine.",
    ],
    hints: [
      "Start the message with {name}.",
      "Put {role} after the.",
      "End with at {camp}.",
    ],
    success: "Your welcome message has all its details.",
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
