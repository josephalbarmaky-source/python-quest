const levels = [
  {
    id: 26,
    slug: "name-a-reusable-action",
    unitId: 6,
    kind: "lesson",
    title: "Name a Reusable Action",
    objective: "Define and call a no-argument function.",
    permittedThroughLevel: 26,
    introducedConcepts: ["C_FUNCTION", "C_NO_ARGUMENT_CALL", "C_PASS"],
    lesson: {
      what: "A function gives a name to a reusable block of code. Defining it stores the steps; calling it runs them.",
      why: "Functions prevent repeated code and divide work into understandable pieces.",
      example: {
        code: 'def wave():\n    print("hello")\n\nwave()',
        stdout: "hello",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Make `signal()` print `Trail clear`, then call it once.",
      constraints: [
        "Require `FunctionDef` named `signal`, `print` inside its body, and one top-level call.",
        "Visible stdout is exactly `Trail clear`.",
        "`pass` may remain only if another statement performs the work.",
      ],
      starter: {
        kind: "inline",
        code: "def signal():\n    # Replace this line with the mission output.\n    pass\n\n# Call signal once.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-26",
      hints: [
        "Indented lines belong to the function.",
        "Replace `pass` with a print call.",
        "After the definition, call `signal()` without arguments.",
      ],
      feedback: {
        "never-calling-function":
          "Defining stores the steps; call the function to run them.",
        "unindented-body": "Indent the function body by four spaces.",
      },
      success: "Your first reusable action answered the call.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 27,
    slug: "give-it-parameters",
    unitId: 6,
    kind: "lesson",
    title: "Give It Parameters",
    objective: "Accept a parameter and use the argument supplied by each call.",
    permittedThroughLevel: 27,
    introducedConcepts: ["C_FUNCTION_PARAMETERS", "C_POSITIONAL_ARGUMENTS"],
    lesson: {
      what: "A parameter is a function's local name for an incoming value. A call supplies an argument for that parameter.",
      why: "Parameters let one function handle many values.",
      example: {
        code: 'def show(item):\n    print(f"Item: {item}")\n\nshow("map")',
        stdout: "Item: map",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Use the parameter so any name receives the correct greeting.",
      constraints: [
        "Require function `greet` with one parameter and an f-string using it.",
        "Visible call output is `Welcome, Mira!`.",
        'Hidden direct calls `greet("Ada")` and `greet("Bo")` capture stdout.',
      ],
      starter: {
        kind: "inline",
        code: 'def greet(name):\n    # Print Welcome, NAME!\n    pass\n\ngreet("Mira")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-27",
      hints: [
        "The parameter `name` changes for each call.",
        "Use that name inside an f-string in the function.",
        'The key line can start `print(f"Welcome, {name}`.',
      ],
      feedback: {
        "hard-coded-mira": "Hidden calls use other names; use the parameter.",
        "returning-without-printing":
          "This mission asks the function to print.",
      },
      success: "One function now welcomes every traveler.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 28,
    slug: "send-a-value-back",
    unitId: 6,
    kind: "lesson",
    title: "Send a Value Back",
    objective: "Return a computed value and use it outside the function.",
    permittedThroughLevel: 28,
    introducedConcepts: ["C_RETURN"],
    lesson: {
      what: "`return` ends a function call and sends one value back to the caller. The caller can print, store, or combine that value.",
      why: "Returned results make functions composable.",
      example: {
        code: "def triple(n):\n    return n * 3\n\nprint(triple(4))",
        stdout: "12",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Implement `double` with a return value.",
      constraints: [
        "Require a `Return` whose expression uses the parameter and multiplication.",
        "Visible stdout is exactly `12`.",
        "Hidden direct calls check `double(0) == 0`, `double(9) == 18`, and `double(-3) == -6`.",
      ],
      starter: {
        kind: "inline",
        code: "def double(number):\n    # Return twice the number.\n    pass\n\nprint(double(6))",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-28",
      hints: [
        "Do not print inside `double`; send a value back.",
        "Use the parameter in a multiplication expression.",
        "The function line you need begins `return number *`.",
      ],
      feedback: {
        "printing-inside-function":
          "The hidden checks inspect the returned value.",
        "returning-literal-12": "Use the parameter so other numbers work.",
      },
      success: "Your function returned a reusable result.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 29,
    slug: "helpful-defaults",
    unitId: 6,
    kind: "lesson",
    title: "Helpful Defaults",
    objective: "Give a function parameter a default value.",
    permittedThroughLevel: 29,
    introducedConcepts: ["C_DEFAULT_PARAMETERS"],
    lesson: {
      what: "A default parameter supplies a value when the caller leaves that argument out. A caller can still provide a replacement.",
      why: "Defaults make common calls short while preserving flexibility.",
      example: {
        code: 'def label(name, mark="+"):\n    return f"{mark}{name}"\n\nprint(label("camp"))',
        stdout: "+camp",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Return a badge string that uses the default symbol or a supplied replacement.",
      constraints: [
        "Require two parameters with one default and a return f-string using both.",
        "Visible stdout is exactly `* Mira *`.",
        'Hidden direct calls check `badge("Sol", "#") == "# Sol #"` and `badge("Ada") == "* Ada *"`.',
      ],
      starter: {
        kind: "inline",
        code: 'def badge(name, symbol="*"):\n    # Return: SYMBOL NAME SYMBOL\n    pass\n\nprint(badge("Mira"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-29",
      hints: [
        "The default is already in the function heading.",
        "Build the returned text from both parameters.",
        'Return `f"{symbol} {name} {symbol}"`.',
      ],
      feedback: {
        "always-using-star-literal":
          "Use `symbol` so a caller can replace the default.",
        "printing-instead-of-returning":
          "The challenge checks the returned string.",
      },
      success: "The function is simple by default and flexible on demand.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 30,
    slug: "route-analyzer",
    unitId: 6,
    kind: "checkpoint",
    title: "Checkpoint: Route Analyzer",
    objective:
      "Define a function with parameters/default, loop over a list, use a conditional, and return a tuple.",
    permittedThroughLevel: 29,
    introducedConcepts: [],
    lesson: {
      what: "A well-shaped function accepts data, performs its own calculation, and returns a result without depending on fixed outside values.",
      why: "This makes logic testable and reusable.",
      example: {
        code: "def count_large(values, limit=10):\n    count = 0\n    for value in values:\n        if value >= limit:\n            count += 1\n    return count\nprint(count_large([4, 12, 15]))",
        stdout: "2",
        explanation:
          "It demonstrates a parameterized accumulator returning one value rather than the checkpoint's tuple.",
      },
    },
    challenge: {
      brief: "Complete `analyze`.",
      constraints: [
        "Require named function, two parameters with one default, one loop, one conditional, accumulators, and tuple return.",
        "Visible stdout is exactly `15\n2`.",
        "Hidden direct calls check empty, custom-target, and boundary data.",
      ],
      starter: {
        kind: "inline",
        code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n\n    # Add every step to total.\n    # Count values greater than or equal to target.\n    # Return (total, reached).\n    pass\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-30",
      hints: [
        "One loop can update both accumulators.",
        "Increase `reached` only when a value meets the target.",
        "After the loop, `return (total, reached)`.",
      ],
      feedback: {
        "return-inside-loop": "Return after every list item has been visited.",
        "fixed-target-5": "Compare against the `target` parameter.",
      },
      success: "The route analyzer works beyond its example.",
    },
    reward: { xp: 30, badgeId: "Function Smith" },
    estimatedMinutes: 15,
  },
];

export default levels;
