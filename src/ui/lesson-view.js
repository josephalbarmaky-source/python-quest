function createElement(document, tagName, textContent = "") {
  const element = document.createElement(tagName);
  element.textContent = textContent;
  return element;
}

function createSection(document, heading) {
  const section = document.createElement("section");
  section.className = "lesson-section";
  section.append(createElement(document, "h3", heading));
  return section;
}

export function renderLesson(
  host,
  level,
  { revealedHints = 0, onRevealHint = null, hintDisabled = false } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const lesson = document.createElement("article");
  lesson.className = "lesson-anatomy";
  const title = createElement(
    document,
    "h2",
    `Level ${level.id}: ${level.title}`,
  );

  const mission = createSection(document, "Mission");
  const kind =
    level.kind === "checkpoint" || level.kind === "final"
      ? "Checkpoint"
      : "Lesson";
  mission.append(
    createElement(document, "p", kind),
    createElement(document, "p", level.objective),
  );

  const what = createSection(document, "What");
  what.append(createElement(document, "p", level.lesson.what));

  const why = createSection(document, "Why");
  why.append(createElement(document, "p", level.lesson.why));

  const example = createSection(document, "Example");
  const exampleCode = createElement(document, "pre", level.lesson.example.code);
  exampleCode.className = "lesson-code";
  const exampleOutput = createElement(
    document,
    "pre",
    level.lesson.example.stdout || "(no output)",
  );
  exampleOutput.className = "lesson-output";
  example.append(
    createElement(document, "p", "Code"),
    exampleCode,
    createElement(document, "p", "Output"),
    exampleOutput,
    createElement(document, "p", level.lesson.example.explanation),
  );

  const challenge = createSection(document, "Challenge");
  challenge.append(createElement(document, "p", level.challenge.brief));

  const constraints = createSection(document, "Constraints");
  const constraintList = document.createElement("ul");
  for (const constraint of level.challenge.constraints) {
    constraintList.append(createElement(document, "li", constraint));
  }
  constraints.append(constraintList);

  const reward = createSection(document, "Reward");
  const badge = level.reward.badgeId
    ? ` and the ${level.reward.badgeId} badge`
    : "";
  reward.append(createElement(document, "p", `${level.reward.xp} XP${badge}.`));

  const hints = createSection(document, "Hints");
  const hintList = document.createElement("ol");
  const count = Math.min(
    Math.max(0, revealedHints),
    level.challenge.hints.length,
  );
  for (const hint of level.challenge.hints.slice(0, count)) {
    hintList.append(createElement(document, "li", hint));
  }
  const hintButton = document.createElement("button");
  hintButton.type = "button";
  hintButton.className = "secondary-button hint-button";
  hintButton.dataset.action = "show-hint";
  hintButton.textContent =
    count >= level.challenge.hints.length
      ? "All hints revealed"
      : "Reveal a hint";
  hintButton.disabled = hintDisabled || count >= level.challenge.hints.length;
  hintButton.onclick = onRevealHint;
  hints.append(hintList, hintButton);

  lesson.append(
    title,
    mission,
    what,
    why,
    example,
    challenge,
    constraints,
    reward,
    hints,
  );
  host.replaceChildren(lesson);
  return lesson;
}
