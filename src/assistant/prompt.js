const MAX_CODE = 6000;
const MAX_OUTPUT = 1500;
const HISTORY_TURNS = 6;

const INSTRUCTIONS = `You are a friendly Python tutor inside a beginner course.
- Use short sentences and plain words.
- Answer only what was asked, in at most 6 sentences.
- Help the learner find the next step. Do not write the full solution unless they ask for the full solution.
- Any code that prints the expected output is correct. It does not have to follow the steps exactly.
- Put code in \`\`\` blocks.`;

const clip = (text, limit) =>
  text.length > limit ? `${text.slice(0, limit)}\n… (cut)` : text;
const block = (title, text) => `${title}:\n\`\`\`\n${text}\n\`\`\``;

function describeRun(run) {
  if (!run) return "The learner has not run this code yet.";
  if (run.passed) return "Last run: it passed.";
  const parts = [`Last run: it did not pass. ${run.message}`];
  if (run.input?.length) parts.push(block("Input used", run.input.join("\n")));
  if (run.expected) parts.push(block("Expected output", run.expected));
  parts.push(
    block("The program printed", clip(run.output || "(nothing)", MAX_OUTPUT)),
  );
  if (run.error) parts.push(block("Python error", run.error));
  return parts.join("\n");
}

export function describeMission({ level, stage, code, run }) {
  if (stage === "learn")
    return [
      `Lesson: ${level.title}`,
      level.lesson.what,
      block("Example code", level.lesson.example.code),
      block("It prints", level.lesson.example.stdout),
    ].join("\n\n");
  const exercise = stage === "practice" ? level.practice : level.challenge;
  const { sample } = exercise;
  return [
    `Exercise: ${level.title}\nGoal: ${exercise.goal}`,
    `Steps:\n${exercise.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}`,
    sample.inputs.length ? block("Sample input", sample.inputs.join("\n")) : "",
    ...Object.entries(sample.seedFiles).map(([path, text]) =>
      block(`File ${path}`, text),
    ),
    block("Expected output", sample.stdout),
    ...Object.entries(sample.outputFiles).map(([path, text]) =>
      block(`${path} should contain`, text),
    ),
    block("The learner's code", clip(code, MAX_CODE)),
    describeRun(run),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function buildMessages({ context, history, question }) {
  return [
    {
      role: "system",
      content: `${INSTRUCTIONS}\n\n${describeMission(context)}`,
    },
    ...history
      .slice(-HISTORY_TURNS)
      .map(({ role, text }) => ({ role, content: text })),
    { role: "user", content: question },
  ];
}
