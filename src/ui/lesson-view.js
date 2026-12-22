import { el, button, icon, richText } from "./dom.js";

const nextStep = (d, text, onClick, className = "primary-button") => {
  const node = button(d, "", onClick, className);
  node.append(el(d, "span", text), icon(d, "next"));
  return node;
};

export function renderMissionHeader(host, level, { unit, completed }) {
  const d = host.ownerDocument;
  const place = el(
    d,
    "p",
    `Unit ${unit.id} · Mission ${level.id}`,
    "mission-place",
  );
  if (completed) {
    const done = el(d, "span", "", "mission-done");
    done.append(icon(d, "check"), d.createTextNode("Done"));
    place.append(done);
  }
  host.replaceChildren(place, el(d, "h1", level.title));
}

function renderExample(d, article, level, onStage) {
  const { lesson } = level;
  article.append(el(d, "h2", "The idea"), richText(d, "p", lesson.what));
  if (lesson.example.explanation)
    article.append(
      el(d, "h2", "How the example works"),
      richText(d, "p", lesson.example.explanation),
    );
  if (lesson.symbols?.length) {
    const list = el(d, "dl", "", "symbol-list");
    for (const symbol of lesson.symbols)
      list.append(el(d, "dt", symbol.code), richText(d, "dd", symbol.meaning));
    article.append(el(d, "h2", "New Python"), list);
  }
  const actions = el(d, "div", "", "mission-actions");
  actions.append(
    nextStep(d, "Start practice", () => onStage?.("practice")),
    button(d, "Skip to the task", () => onStage?.("task"), "text-link"),
  );
  article.append(actions);
}

function renderExercise(
  d,
  article,
  exercise,
  { stage, revealedHints, onRevealHint, hintDisabled, reward, completed },
) {
  article.append(richText(d, "p", exercise.goal, "mission-goal"));
  const steps = el(d, "ol", "", "mission-steps");
  for (const step of exercise.steps) steps.append(richText(d, "li", step));
  article.append(
    el(d, "h2", "What to do"),
    steps,
    el(
      d,
      "p",
      stage === "practice"
        ? "Practice is a warm-up. Any code that prints the expected output works."
        : `Any code that prints the expected output passes.${completed ? "" : ` You earn ${reward} tokens.`}`,
      "mission-note",
    ),
  );
  const count = Math.min(revealedHints, exercise.hints.length);
  const hints = el(d, "section", "", "mission-hints");
  hints.setAttribute("aria-label", "Hints");
  if (count) {
    const list = el(d, "ol", "", "hint-list");
    for (const hint of exercise.hints.slice(0, count))
      list.append(richText(d, "li", hint));
    hints.append(list);
  }
  const finished = count >= exercise.hints.length;
  const hintButton = button(d, "", onRevealHint);
  hintButton.dataset.action = "show-hint";
  hintButton.append(
    icon(d, "hint"),
    el(
      d,
      "span",
      finished
        ? "No more hints"
        : count
          ? `Next hint (${count} of ${exercise.hints.length})`
          : "Show a hint",
    ),
  );
  hintButton.disabled = hintDisabled || finished;
  hints.append(hintButton);
  article.append(hints);
}

export function renderLesson(
  host,
  level,
  {
    stage = "task",
    revealedHints = 0,
    onRevealHint = null,
    hintDisabled = false,
    onStage = null,
    completed = false,
  } = {},
) {
  const d = host.ownerDocument;
  const article = el(d, "article", "", "lesson-anatomy");
  if (stage === "learn") renderExample(d, article, level, onStage);
  else
    renderExercise(
      d,
      article,
      stage === "practice" ? level.practice : level.challenge,
      {
        stage,
        revealedHints,
        onRevealHint,
        hintDisabled,
        completed,
        reward: level.reward.xp,
      },
    );
  host.replaceChildren(article);
  host.scrollTop = 0;
  return article;
}
