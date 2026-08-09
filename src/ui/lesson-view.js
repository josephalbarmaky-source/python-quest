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

  const idea = createSection(document, "Here's the idea");
  idea.append(createElement(document, "p", level.lesson.what));

  const example = createSection(document, "Tiny example");
  const exampleCode = createElement(document, "pre", level.lesson.example.code);
  exampleCode.className = "lesson-code";
  const hasErrorOutput = Boolean(level.lesson.example.stderr);
  const exampleOutput = createElement(
    document,
    "pre",
    hasErrorOutput
      ? level.lesson.example.stderr
      : level.lesson.example.stdout || "(no output)",
  );
  exampleOutput.className = "lesson-output";
  example.append(
    createElement(document, "p", "Code"),
    exampleCode,
    createElement(document, "p", hasErrorOutput ? "Error output" : "Output"),
    exampleOutput,
    createElement(document, "p", level.lesson.example.explanation),
  );

  const tryIt = createSection(document, "Try it");
  tryIt.append(createElement(document, "p", level.challenge.brief));
  const criteriaHeading = createElement(document, "h4", "Your goal");
  const criteriaList = document.createElement("ul");
  for (const criterion of level.challenge.successCriteria) {
    criteriaList.append(createElement(document, "li", criterion));
  }
  tryIt.append(criteriaHeading, criteriaList);

  const details = document.createElement("details");
  details.className = "lesson-details";
  const detailsSummary = document.createElement("summary");
  detailsSummary.append(createElement(document, "h3", "More detail"));
  details.append(detailsSummary);
  const detailsContent = document.createElement("div");
  detailsContent.className = "lesson-details-content";
  if (level.lesson.symbols.length > 0) {
    detailsContent.append(createElement(document, "h4", "Code pieces"));
    const list = document.createElement("dl");
    list.className = "teaching-points-list";
    for (const symbol of level.lesson.symbols) {
      list.append(
        createElement(document, "dt", symbol.code),
        createElement(document, "dd", symbol.meaning),
      );
    }
    detailsContent.append(list);
  }
  detailsContent.append(
    createElement(document, "h4", "Why it helps"),
    createElement(document, "p", level.lesson.why),
  );
  details.append(detailsContent);

  const reward = createSection(document, "Reward");
  const badge = level.reward.badgeId
    ? ` and the ${level.reward.badgeId} badge`
    : "";
  reward.append(
    createElement(document, "p", `${level.reward.xp} Trail Tokens${badge}.`),
  );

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

  lesson.append(title, mission, idea, example, tryIt, details, reward, hints);
  host.replaceChildren(lesson);
  return lesson;
}
