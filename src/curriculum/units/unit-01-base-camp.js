const LEVEL_01_REWARD_XP = 10;
const CHECKPOINT_REWARD_XP = 30;

const levels = [
  {
    id: 1,
    slug: "first-message",
    unitId: 1,
    kind: "lesson",
    title: "First Message",
    objective: "Call print() with a string literal and recognize stdout as the program's visible result.",
    permittedThroughLevel: 1,
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    lesson: {
      what: "print() sends a value to the console. Text written between matching quotes is a string.",
      why: "Visible output lets you check what a program is doing.",
      example: {
        code: 'print("Trail ready")',
        stdout: "Trail ready",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print exactly Hello, Python! on one line.",
      constraints: ["Use print() with a string output."],
      starter: {
        kind: "inline",
        code: '# Print the mission phrase on the next line.\n',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-01",
      hints: [
        "Use the print() shape from the example.",
        "Put the requested text between matching quotes.",
        'The key line begins print("Hello".',
      ],
      feedback: {
        mistakeCode: "First print output mismatch",
      },
      success: "Signal received. Your first Python message is live.",
    },
    reward: {
      xp: LEVEL_01_REWARD_XP,
      badgeId: null,
    },
    estimatedMinutes: 6,
  },
  {
    id: 2,
    slug: "number-machines",
    unitId: 1,
    kind: "lesson",
    title: "Number Machines",
    objective: "Build and print a numeric expression using multiplication and addition.",
    permittedThroughLevel: 2,
    introducedConcepts: [],
    lesson: {
      what: "Expressions combine values and operators. Python multiplies before it adds unless you use parentheses.",
      why: "Programs become useful when they calculate instead of only repeating text.",
      example: {
        code: "print(4 + 3 * 2)",
        stdout: "10",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Use multiplication and addition in the argument to print() to produce 17.",
      constraints: ["Build the value using arithmetic, not a literal answer."],
      starter: {
        kind: "inline",
        code: '# Replace 0 with one expression that uses * and +.\nprint(0)\n',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-02",
      hints: [
        "Build the number instead of typing 17 directly.",
        "Find a multiplication result close to 17, then add the remainder.",
        '"3 * 5 + 2" has the right shape.',
      ],
      feedback: {
        mistakeCode: "Use multiplication and addition",
      },
      success: "The number machine is humming.",
    },
    reward: {
      xp: LEVEL_01_REWARD_XP,
      badgeId: null,
    },
    estimatedMinutes: 6,
  },
  {
    id: 3,
    slug: "pack-a-variable",
    unitId: 1,
    kind: "lesson",
    title: "Pack a Variable",
    objective: "Assign a value to a variable and use that variable later.",
    permittedThroughLevel: 3,
    introducedConcepts: [],
    lesson: {
      what: "A variable is a name attached to a value. Assignment uses = to store the value, and the name can be used again.",
      why: "Names make data easier to reuse and change.",
      example: {
        code: 'direction = "east"\nprint(direction)',
        stdout: "east",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Store north in the variable direction, then print the variable.",
      constraints: ["Use variable assignment and variable output."],
      starter: {
        kind: "inline",
        code: 'direction = "change me"\n# Print the variable, not a second copy of the text.\n',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-03",
      hints: [
        "Change the value on the assignment line.",
        "Use the name direction inside print().",
        'Your second executable line can be print(direction).',
      ],
      feedback: {
        mistakeCode: "Assign then print variable",
      },
      success: "Your first variable is packed and ready.",
    },
    reward: {
      xp: LEVEL_01_REWARD_XP,
      badgeId: null,
    },
    estimatedMinutes: 6,
  },
  {
    id: 4,
    slug: "build-a-message",
    unitId: 1,
    kind: "lesson",
    title: "Build a Message",
    objective: "Insert variables into an f-string.",
    permittedThroughLevel: 4,
    introducedConcepts: [],
    lesson: {
      what: "An f-string starts with f before the opening quote. Names inside braces are replaced by their current values.",
      why: "F-strings make readable messages from changing data.",
      example: {
        code: 'name = "Ari"\nprint(f"Guide: {name}")',
        stdout: "Guide: Ari",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print exactly Mira is the navigator using one f-string and both variables.",
      constraints: ["Use one f-string that references both values."],
      starter: {
        kind: "inline",
        code: 'name = "Mira"\nrole = "navigator"\n# Print one f-string using both variables.\n',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-04",
      hints: [
        "Put f before the opening quote.",
        "Use {name} and {role} where their values belong.",
        'The message shape is f"{name} is the {role}".',
      ],
      feedback: {
        mistakeCode: "Use a single f-string",
      },
      success: "Your message now changes with its data.",
    },
    reward: {
      xp: LEVEL_01_REWARD_XP,
      badgeId: null,
    },
    estimatedMinutes: 6,
  },
  {
    id: 5,
    slug: "hero-card",
    unitId: 1,
    kind: "checkpoint",
    title: "Checkpoint: Hero Card",
    objective: "Combine printing, arithmetic, variables, and f-strings in a two-line hero card.",
    permittedThroughLevel: 5,
    introducedConcepts: [],
    lesson: {
      what: "A small program can calculate values, store them under clear names, and format them into useful output.",
      why: "This is the complete pattern behind many simple reports.",
      example: {
        code: 'pilot = "Ada"\nlevel = 4 + 5\nprint(f"{pilot}: {level}")',
        stdout: "Ada: 9",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Set hero to Nova, calculate level 6 with multiplication, set place to Base Camp, then print Hero: Nova and Level 6 at Base Camp.",
      constraints: ["Use two f-strings and multiplication for level."],
      starter: {
        kind: "inline",
        code: 'hero = "change me"\nlevel = 0\nplace = "change me"\n\n# Print the two requested lines with f-strings.\n',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-05",
      hints: [
        "Finish the three variables before printing.",
        "Make 6 with multiplication, such as two factors.",
        "The second line needs all of level, at, and place in one f-string.",
      ],
      feedback: {
        mistakeCode: "Checkpoint checkpoint rules",
      },
      success: "Hero card complete. Base Camp is behind you.",
    },
    reward: {
      xp: CHECKPOINT_REWARD_XP,
      badgeId: "Signal Starter",
    },
    estimatedMinutes: 15,
  },
];

export default levels;
