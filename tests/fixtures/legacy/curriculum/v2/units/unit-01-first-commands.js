import { permittedThroughLevelFor } from "../concepts.js";

const lesson = ({
  id,
  title,
  objective,
  introducedConcepts = [],
  what,
  symbols,
  example,
  why,
  brief,
  starter,
  criteria,
  hints,
  success,
  checkpoint = false,
}) => ({
  id,
  slug: title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
  unitId: 1,
  kind: checkpoint ? "checkpoint" : "lesson",
  title,
  objective,
  permittedThroughLevel: permittedThroughLevelFor(id),
  introducedConcepts,
  lesson: { what, symbols, example, why },
  challenge: {
    brief,
    allowedTools: checkpoint
      ? [
          "print()",
          "text in quotes",
          "numbers",
          "+",
          "-",
          "*",
          "/",
          "parentheses",
          "comments",
        ]
      : [],
    successCriteria: criteria,
    constraints: ["Use the code shape introduced in this mission."],
    starter: { kind: "inline", code: starter, fromLevelId: null, append: "" },
    visibleCaseId: "visible",
    validationId: `level-${String(id).padStart(2, "0")}`,
    hints,
    feedback: {
      "Check your code":
        "Compare your code and result with the mission carefully.",
    },
    success,
  },
  reward: checkpoint
    ? { xp: 30, badgeId: "First Signal" }
    : { xp: 10, badgeId: null },
  estimatedMinutes: checkpoint ? 15 : 6,
});

export default [
  lesson({
    id: 1,
    title: "Show Your First Text",
    objective: "Tell Python to show one short piece of text.",
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    what: "print() asks Python to show something. Matching quotes mark the text you want to show.",
    symbols: [
      { code: "print", meaning: "The instruction that shows a result." },
      { code: "(", meaning: "Starts the space for print's value." },
      { code: '"text"', meaning: "Matching quotes hold text." },
      { code: ")", meaning: "Closes the print instruction." },
    ],
    example: {
      code: 'print("Trail ready")',
      stdout: "Trail ready",
      explanation: "Python shows the text between the matching quotes.",
    },
    why: "Showing a result lets you see what your code asked Python to do.",
    brief: "Use print() to show exactly Hello, Python! on one line.",
    starter: 'print("change me")',
    criteria: [
      "Use print().",
      "Put Hello, Python! between matching quotes.",
      "Show no extra text.",
    ],
    hints: [
      "Start with print().",
      "Put the sentence inside matching quotes.",
      'Try print("Hello, Python!").',
    ],
    success: "Signal received. Your first Python message is live.",
  }),
  lesson({
    id: 2,
    title: "Read a Small Script",
    objective: "Read code from top to bottom and add a note for a person.",
    introducedConcepts: ["C_COMMENT"],
    what: "Python runs ordinary instructions from top to bottom. A line starting with # is a note for people and is not run.",
    symbols: [
      { code: "#", meaning: "Starts a note that Python skips." },
      { code: "new line", meaning: "Moves to the next instruction." },
    ],
    example: {
      code: '# Get ready\nprint("Pack boots")',
      stdout: "Pack boots",
      explanation: "The note is skipped, then the next line runs.",
    },
    why: "Notes make a small script easier to read later.",
    brief: "Write a note, then print Ready after it.",
    starter: '# Add your note above the next line.\nprint("change me")',
    criteria: [
      "Put a note on its own line.",
      "Print exactly Ready on the next line.",
    ],
    hints: [
      "A note starts with #.",
      "Keep print() on its own line.",
      'Your final line can be print("Ready").',
    ],
    success: "You can now read code in the order Python follows it.",
  }),
  lesson({
    id: 3,
    title: "Print a Number",
    objective: "Show a number without turning it into text.",
    introducedConcepts: ["C_INTEGER_LITERAL"],
    what: "A whole number can go inside print() without quotes. Quotes would make it text instead.",
    symbols: [
      { code: "7", meaning: "A whole number value." },
      { code: "no quotes", meaning: "Keeps the value as a number." },
    ],
    example: {
      code: "print(7)",
      stdout: "7",
      explanation: "The number is printed directly, without quotes.",
    },
    why: "Numbers can be used for calculations in the next missions.",
    brief: "Use print() to show the number 12 without quotes.",
    starter: "print(0)",
    criteria: [
      "Use print().",
      "Put 12 inside the parentheses.",
      "Do not use quotes around 12.",
    ],
    hints: [
      "Replace 0 with 12.",
      "Numbers do not need quotes.",
      "Use print(12).",
    ],
    success:
      "Number found. Python can now work with a value you can calculate.",
  }),
  lesson({
    id: 4,
    title: "Add and Subtract",
    objective: "Let Python calculate with plus and minus.",
    introducedConcepts: ["C_ADD_SUB"],
    what: "+ adds numbers and - takes one number away from another. Python works out the expression before print() shows it.",
    symbols: [
      { code: "+", meaning: "Adds two values." },
      { code: "-", meaning: "Takes the value on the right away." },
    ],
    example: {
      code: "print(9 - 4 + 2)",
      stdout: "7",
      explanation:
        "Python calculates the number expression, then shows the result.",
    },
    why: "Calculations save you from working out every total by hand.",
    brief: "Use + and - in one print() expression to show 10.",
    starter: "print(0 + 0 - 0)",
    criteria: [
      "Use both + and -.",
      "Let Python calculate 10.",
      "Show exactly 10.",
    ],
    hints: [
      "Start with a number bigger than 10.",
      "Then subtract a small amount.",
      "For example, 12 - 3 + 1 makes 10.",
    ],
    success: "Your first calculation is on the trail map.",
  }),
  lesson({
    id: 5,
    title: "Multiply and Group",
    objective:
      "Multiply, divide, and use parentheses to make calculation order clear.",
    introducedConcepts: ["C_MULT_DIV_GROUP"],
    what: "* multiplies and / divides. Python normally multiplies and divides before adding, while parentheses make one part happen first.",
    symbols: [
      { code: "*", meaning: "Multiplies values." },
      { code: "/", meaning: "Divides one value by another." },
      { code: "( )", meaning: "Groups the part Python should work out first." },
    ],
    example: {
      code: "print((8 + 4) / 2)",
      stdout: "6.0",
      explanation: "The parentheses make 8 + 4 happen before division.",
    },
    why: "Grouping makes longer calculations predictable and readable.",
    brief: "Use multiplication and grouping to show exactly 18.",
    starter: "print((0 + 0) * 0)",
    criteria: ["Use *.", "Use parentheses.", "Let Python calculate 18."],
    hints: [
      "Think of two numbers whose product is 18.",
      "Use parentheses around a small addition.",
      "(4 + 2) * 3 makes 18.",
    ],
    success: "Your calculation tools are ready for camp work.",
  }),
  lesson({
    id: 6,
    title: "Checkpoint: Camp Supply Sign",
    objective:
      "Make a clear camp sign using the first commands you have learned.",
    what: "This checkpoint combines small tools you already practiced. No new code idea is hiding here.",
    symbols: [],
    example: {
      code: '# Camp sign\nprint("Water: 12")\nprint((3 + 1) * 2)',
      stdout: "Water: 12\n8",
      explanation: "A note and two print lines make a readable sign.",
    },
    why: "Combining familiar pieces is how a program becomes useful.",
    brief:
      "Make a two-line Camp Supplies sign. First show Camp Supplies. Then calculate and show 14 using +, -, or *.",
    starter: "# Write your camp supply sign below.",
    criteria: [
      "Print Camp Supplies on the first line.",
      "Use a calculation for 14 on the second line.",
      "Keep your sign to two printed lines.",
    ],
    hints: [
      "Start with one print line for the title.",
      "Use a number expression, not just print(14).",
      "Try 7 * 2 for the second line.",
    ],
    success: "First Signal badge earned. Your camp sign is ready.",
    checkpoint: true,
  }),
];
