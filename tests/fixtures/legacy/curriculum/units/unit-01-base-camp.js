const levels = [
  {
    id: 1,
    slug: "first-message",
    unitId: 1,
    kind: "lesson",
    title: "First Message",
    objective:
      "Use `print()` to tell Python to show `Hello, Python!` as your program’s output.",
    permittedThroughLevel: 1,
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    lesson: {
      what: "`print()` tells Python to show something. Matching quote marks identify the text you want Python to show.",
      why: "The text your program displays is its output, so you can see what your code asked Python to show.",
      example: {
        code: 'print("Trail ready")',
        stdout: "Trail ready",
        explanation:
          "`print()` tells Python to show the text between the matching quote marks, so `Trail ready` appears as the program’s output.",
      },
    },
    challenge: {
      brief: "Use `print()` to show exactly `Hello, Python!` on one line.",
      constraints: [
        "Use one `print()` line.",
        "Put `Hello, Python!` between matching quote marks.",
        "Your program’s output must be exactly `Hello, Python!` with no extra text.",
      ],
      starter: {
        kind: "inline",
        code: "# Print the mission phrase on the next line.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-01",
      hints: [
        "Start with `print()`; it tells Python to show something.",
        "Put `Hello, Python!` between matching quote marks inside the parentheses.",
        'Your line can be `print("Hello, Python!")`.',
      ],
      feedback: {
        "Missing quotes": "Text needs matching quotes.",
        "Wrong case or punctuation":
          "The console text must match the mission exactly.",
      },
      success: "Signal received. Your first Python message is live.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 2,
    slug: "number-machines",
    unitId: 1,
    kind: "lesson",
    title: "Number Machines",
    objective:
      "Build and print a numeric expression using addition, multiplication, and Python's order of operations.",
    permittedThroughLevel: 2,
    introducedConcepts: ["C_INTEGER_LITERAL", "C_ARITHMETIC"],
    lesson: {
      what: "An expression combines values and operators to make a new value. Python multiplies before it adds unless parentheses change the order.",
      why: "Programs become useful when they calculate instead of only repeating text.",
      example: {
        code: "print(4 + 3 * 2)",
        stdout: "10",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Use multiplication and addition in the argument to `print()` to produce `17`.",
      constraints: [
        "Require `print` whose argument contains both `Mult` and `Add` AST operators.",
        "Visible stdout is exactly `17`; a literal-only print fails source validation.",
      ],
      starter: {
        kind: "inline",
        code: "# Replace 0 with one expression that uses * and +.\nprint(0)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-02",
      hints: [
        "Build the number instead of typing 17 directly.",
        "Find a multiplication result close to 17, then add the remainder.",
        "`3 * 5 + 2` has the right shape.",
      ],
      feedback: {
        "Direct `print(17)`":
          "Use both multiplication and addition so Python does the calculation.",
        "Output other than 17": "Check multiplication-before-addition.",
      },
      success: "The number machine is humming.",
    },
    reward: { xp: 10, badgeId: null },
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
    introducedConcepts: ["C_NAME", "C_ASSIGNMENT"],
    lesson: {
      what: "A variable is a name attached to a value. Assignment uses `=` to store the value, and the name can be used again.",
      why: "Names make data easier to reuse and change.",
      example: {
        code: 'direction = "east"\nprint(direction)',
        stdout: "east",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Store `north` in the variable `direction`, then print the variable.",
      constraints: [
        "Require assignment to `direction`; require `print(direction)` through a `Name` node.",
        "Visible stdout is exactly `north`.",
      ],
      starter: {
        kind: "inline",
        code: 'direction = "change me"\n# Print the variable, not a second copy of the text.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-03",
      hints: [
        "Change the value on the assignment line.",
        "Use the name `direction` inside `print()`.",
        "Your second executable line can be `print(direction)`.",
      ],
      feedback: {
        'Printing `"north"` directly':
          "Print the stored variable so the name is actually used.",
        "Using `==`": "One `=` stores a value; two compare values later.",
      },
      success: "Your first variable is packed and ready.",
    },
    reward: { xp: 10, badgeId: null },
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
    introducedConcepts: ["C_F_STRING"],
    lesson: {
      what: "An f-string starts with `f` before the opening quote. Names inside braces are replaced by their current values.",
      why: "F-strings make readable messages from changing data.",
      example: {
        code: 'name = "Ari"\nprint(f"Guide: {name}")',
        stdout: "Guide: Ari",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print exactly `Mira is the navigator` using one f-string and both variables.",
      constraints: [
        "Require a `JoinedStr` containing `name` and `role`; require one print.",
        "Visible stdout is exact.",
      ],
      starter: {
        kind: "inline",
        code: 'name = "Mira"\nrole = "navigator"\n# Print one f-string using both variables.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-04",
      hints: [
        "Put `f` before the opening quote.",
        "Use `{name}` and `{role}` where their values belong.",
        'The message shape is `f"{name} is the {role}"`.',
      ],
      feedback: {
        "Literal braces": "An f-string needs `f` before its quote.",
        "Repeating literal values": "Use both variable names inside braces.",
      },
      success: "Your message now changes with its data.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 5,
    slug: "hero-card",
    unitId: 1,
    kind: "checkpoint",
    title: "Checkpoint: Hero Card",
    objective:
      "Combine printing, arithmetic, variables, and f-strings in a two-line hero card.",
    permittedThroughLevel: 4,
    introducedConcepts: [],
    lesson: {
      what: "A small program can calculate values, store them under clear names, and format them into useful output.",
      why: "This is the complete pattern behind many simple reports.",
      example: {
        code: 'pilot = "Ada"\nscore = 4 + 5\nprint(f"{pilot}: {score}")',
        stdout: "Ada: 9",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Set `hero` to `Nova`, calculate level 6 with a multiplication expression, set `place` to `Base Camp`, then print `Hero: Nova` and `Level 6 at Base Camp` on separate lines.",
      constraints: [
        "Require assignments to all three names, `level` value from a `Mult` expression, two f-string print calls, and exact two-line stdout.",
        "No hidden data case is needed because source structure supplies integrity.",
      ],
      starter: {
        kind: "inline",
        code: 'hero = "change me"\nlevel = 0\nplace = "change me"\n\n# Print the two requested lines with f-strings.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-05",
      hints: [
        "Finish the three variables before printing.",
        "Make 6 with multiplication, such as two factors.",
        "The second line needs all of `level`, `at`, and `place` in one f-string.",
      ],
      feedback: {
        "One combined line": "Use two separate `print()` calls.",
        "Literal level 6":
          "The checkpoint asks Python to calculate the level with multiplication.",
      },
      success: "Hero card complete. Base Camp is behind you.",
    },
    reward: { xp: 30, badgeId: "Signal Starter" },
    estimatedMinutes: 15,
  },
];

export default levels;
