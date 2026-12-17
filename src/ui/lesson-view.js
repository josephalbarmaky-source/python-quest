import { el, button, list } from "./dom.js";
import { getLevel } from "../curriculum/index.js";

function section(d, title) {
  const node = el(d, "section", "", "lesson-section");
  node.append(el(d, "h3", title));
  return node;
}
function sampleBlock(d, sample, label = "Example") {
  const block = el(d, "div", "", "sample-block");
  block.append(el(d, "h4", label));
  if (sample.inputs?.length) {
    block.append(
      el(d, "p", "Inputs, in order", "code-label"),
      el(d, "pre", sample.inputs.join("\n"), "lesson-output"),
    );
  }
  for (const [path, contents] of Object.entries(sample.seedFiles ?? {})) {
    block.append(
      el(d, "p", `Starting file: ${path}`, "code-label"),
      el(d, "pre", contents, "lesson-output"),
    );
  }
  const output = sample.stdout ?? sample.output ?? sample.expectedOutput;
  if (output !== undefined)
    block.append(
      el(d, "p", "Expected output", "code-label"),
      el(d, "pre", String(output), "lesson-output"),
    );
  return block;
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
    showExampleCode = true,
  } = {},
) {
  const d = host.ownerDocument;
  const article = el(d, "article", "", "lesson-anatomy");
  if (stage === "learn") {
    const idea = section(d, "A small idea. A useful skill.");
    idea.append(el(d, "p", level.lesson.what));
    if (level.prerequisites?.length) {
      const p = el(d, "p", "", "prerequisite-copy");
      p.append(el(d, "strong", "Builds on: "));
      p.append(
        level.prerequisites
          .map((key) => {
            try {
              return getLevel(key).title;
            } catch {
              return key;
            }
          })
          .join(", "),
      );
      idea.append(p);
    }
    const example = section(d, "See it in action");
    if (showExampleCode)
      example.append(el(d, "pre", level.lesson.example.code, "lesson-code"));
    example.append(
      sampleBlock(d, level.lesson.example, "Worked example"),
      el(d, "p", level.lesson.example.explanation),
    );
    const pieces = section(d, "Read the code");
    const dl = el(d, "dl", "", "teaching-points-list");
    for (const symbol of level.lesson.symbols ?? [])
      dl.append(el(d, "dt", symbol.code), el(d, "dd", symbol.meaning));
    pieces.append(dl);
    const why = section(d, "Where this helps");
    why.append(el(d, "p", level.lesson.why));
    article.append(
      idea,
      example,
      pieces,
      why,
      button(
        d,
        "Try a guided practice →",
        () => onStage?.("practice"),
        "primary-button stage-continue",
      ),
    );
  } else {
    const practice = stage === "practice";
    const task = practice ? level.practice : level.challenge;
    const lead = section(
      d,
      practice ? "Make it your own" : "Your independent task",
    );
    lead.append(
      el(d, "p", task?.objective ?? level.objective, "stage-objective"),
      el(d, "p", task?.brief ?? level.challenge.brief),
    );
    const writing = el(d, "div", "", "writing-cue");
    writing.append(
      el(d, "strong", "Your turn to write"),
      el(
        d,
        "p",
        "Use the short comments as a guide. Write the Python yourself, then run it and compare the result. The Learn tab is there whenever you need a reminder.",
      ),
    );
    lead.append(writing);
    if (!practice) {
      lead.append(
        el(d, "h4", "Your program should"),
        list(
          d,
          level.challenge.successCriteria.filter(
            (item) => item !== level.challenge.brief,
          ),
        ),
      );
      if (level.challenge.constraints?.length)
        lead.append(
          el(d, "h4", "Keep in mind"),
          list(d, level.challenge.constraints),
        );
    }
    article.append(lead);
    const samples = practice
      ? task?.example
        ? [task.example]
        : []
      : (level.challenge.samples ?? []);
    if (samples.length) {
      const examples = section(d, "Inputs & expected output");
      samples.forEach((sample, i) =>
        examples.append(sampleBlock(d, sample, `Example ${i + 1}`)),
      );
      article.append(examples);
    }
    if (!practice && level.challenge.allowedTools?.length) {
      const tools = el(d, "details", "", "lesson-section known-tools");
      tools.append(
        el(
          d,
          "summary",
          `Tools you know (${level.challenge.allowedTools.length})`,
        ),
      );
      const chips = el(d, "div", "", "tool-chips");
      for (const tool of level.challenge.allowedTools)
        chips.append(el(d, "code", tool));
      tools.append(chips);
      article.append(tools);
    }
    const hints = section(d, "A nudge when you need one");
    const hintsContent = task?.hints ?? level.challenge.hints;
    const count = Math.min(revealedHints, hintsContent.length);
    hints.append(list(d, hintsContent.slice(0, count), true));
    const hintButton = button(
      d,
      count >= hintsContent.length ? "All hints revealed" : "Reveal a hint",
      onRevealHint,
    );
    hintButton.dataset.action = "show-hint";
    hintButton.disabled = hintDisabled || count >= hintsContent.length;
    hints.append(hintButton);
    article.append(hints);
    if (practice)
      article.append(
        el(
          d,
          "p",
          "Practice is a space to experiment. Your task is where you earn completion.",
          "stage-footnote",
        ),
        button(
          d,
          "Ready for your task →",
          () => onStage?.("task"),
          "primary-button stage-continue",
        ),
      );
    else
      article.append(
        el(
          d,
          "p",
          `Complete this task to earn ${level.reward.xp} Trail Tokens${level.reward.badgeId ? ` and the ${level.reward.badgeId} badge` : ""}. Rewards are awarded once.`,
          "stage-footnote",
        ),
      );
  }
  host.replaceChildren(article);
  return article;
}
