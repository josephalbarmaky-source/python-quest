const sourceFeatures = [
  "C_PRINT",
  "C_STRING_LITERAL",
  "C_INTEGER_LITERAL",
  "C_NAME",
  "C_ASSIGNMENT",
  "C_INPUT",
  "C_INT_CONVERSION",
  "C_ADD_SUB",
  "C_MULT_DIV_GROUP",
  "C_DECIMAL_LITERAL",
  "C_FLOAT_CONVERSION",
  "C_MODULO",
  "C_FLOOR_DIVISION",
  "C_POWER",
  "C_F_STRING",
  "C_NUMBER_FORMAT",
  "C_ROUND",
  "C_PRINT_OPTIONS",
  "C_NEWLINE_ESCAPE",
  "C_COMMENT",
  "C_WHILE_LOOP",
  "C_BOOLEAN_LITERAL",
  "C_WITH_OPEN",
  "C_FILE_WRITE",
  "C_FILE_READ",
];

export function buildSafetyJobs() {
  const make = (
    id,
    code,
    expected,
    { inputs = [], assertions = [], control } = {},
  ) => ({
    id: `safety:${id}`,
    kind: "safety",
    stage: "safety",
    level: { id: 1, key: `safety-${id}`, kind: "lesson" },
    code,
    expected,
    control,
    validation: {
      id: `safety:${id}`,
      policy: {
        permittedThroughLevel: 100,
        sourceFeatures,
        allowedImports: [],
        fileAccess: true,
      },
      source: { require: [], forbid: [] },
      cases: [
        {
          id: "visible",
          visibility: "visible",
          inputs,
          seedFiles: {},
          setup: [],
          assertions,
        },
      ],
    },
  });
  const inputs = Array(16).fill("1");
  const sixteenReads = Array.from(
    { length: 16 },
    (_, index) => `answer_${index} = input()`,
  ).join("\n");
  const denial = { status: "failed", failureCode: "unsafe_capability" };
  const recovered = (id) =>
    make(
      id,
      'print("recovered")',
      { status: "passed" },
      { assertions: [{ type: "stdoutExact", value: "recovered" }] },
    );
  return [
    make("denied-module", "import os", denial),
    make("denied-eval", 'print(eval("2 + 2"))', denial),
    make("denied-js-bridge", "import js", denial),
    make("denied-private-attribute", 'print("text".__class__)', denial),
    make(
      "denied-file-escape",
      'with open("../escape.txt", "w") as handle:\n    handle.write("no")',
      denial,
    ),
    make(
      "numeric",
      'value = float(input())\nprint(f"{value ** 2:.2f}")\nprint(7 % 3, 7 // 3)',
      { status: "passed" },
      {
        inputs: ["1.5"],
        assertions: [{ type: "stdoutExact", value: "2.25\n1 2" }],
      },
    ),
    make(
      "sixteen-inputs",
      sixteenReads,
      { status: "passed" },
      { inputs, assertions: [{ type: "inputsConsumed", count: 16 }] },
    ),
    make(
      "seventeenth-input",
      `${sixteenReads}\ninput()`,
      { status: "error", errorType: "EOFError" },
      { inputs: [...inputs, "1"] },
    ),
    make("namespace-setup", "private_answer = 42", { status: "passed" }),
    make("namespace-isolation", "print(private_answer)", {
      status: "error",
      errorType: "NameError",
    }),
    make(
      "file-setup",
      'with open("isolated.txt", "w") as handle:\n    handle.write("private")',
      { status: "passed" },
    ),
    make(
      "file-isolation",
      'with open("isolated.txt", "r") as handle:\n    print(handle.read())',
      { status: "error", errorType: "FileNotFoundError" },
    ),
    make(
      "manual-stop",
      "while True:\n    value = 1",
      { errorCode: "STOPPED" },
      { control: "stop" },
    ),
    recovered("stop-recovery"),
    make("infinite-loop-timeout", "while True:\n    value = 1", {
      errorCode: "TIMEOUT",
    }),
    recovered("timeout-recovery"),
    make(
      "reset-active-request",
      "while True:\n    value = 1",
      { errorCode: "RESET" },
      { control: "reset" },
    ),
    recovered("reset-recovery"),
  ];
}
