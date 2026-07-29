export function renderCelebration(
  host,
  {
    level,
    firstPass = false,
    reducedMotion = false,
    nextLevelId = null,
    onRest = null,
    onContinue = null,
  } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const card = document.createElement("section");
  card.className = "celebration-card";
  card.setAttribute("role", "status");
  const heading = document.createElement("h2");
  heading.textContent = level.challenge.success;
  const reward = document.createElement("p");
  reward.textContent = firstPass
    ? `${level.reward.xp} XP awarded.`
    : "Replay complete. XP is awarded only on first completion.";
  card.append(heading, reward);
  if (level.reward.badgeId) {
    const badge = document.createElement("p");
    badge.textContent = `Badge earned: ${level.reward.badgeId}. Unit ${level.unitId} complete.`;
    card.append(badge);
  }
  const recap = document.createElement("p");
  recap.textContent = `Unit ${level.unitId} complete. Rest here or continue when you are ready.`;
  card.append(recap);
  if (!reducedMotion) {
    const sparks = document.createElement("div");
    sparks.className = "celebration-sparks";
    sparks.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 7; index += 1) {
      const spark = document.createElement("span");
      spark.className = "celebration-spark";
      sparks.append(spark);
    }
    card.append(sparks);
  }
  const actions = document.createElement("div");
  actions.className = "celebration-actions";
  const rest = document.createElement("button");
  rest.type = "button";
  rest.className = "secondary-button";
  rest.textContent = "Rest here";
  rest.addEventListener("click", () => onRest?.());
  actions.append(rest);
  if (nextLevelId !== null) {
    const next = document.createElement("button");
    next.type = "button";
    next.className = "primary-button";
    next.textContent = `Continue to level ${nextLevelId}`;
    next.addEventListener("click", () => onContinue?.());
    actions.append(next);
  }
  card.append(actions);
  host.replaceChildren(card);
  return card;
}
