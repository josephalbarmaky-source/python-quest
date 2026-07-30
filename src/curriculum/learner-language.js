function addField(fields, path, text) {
  if (typeof text === "string" && text.length > 0) {
    fields.push({ path, text });
  }
}

function addArray(fields, path, values) {
  values.forEach((text, index) => addField(fields, `${path}[${index}]`, text));
}

export function collectLearnerFields(level) {
  const fields = [];

  addField(fields, "title", level.title);
  addField(fields, "objective", level.objective);
  addField(fields, "lesson.what", level.lesson.what);
  level.lesson.symbols.forEach((symbol, index) => {
    addField(fields, `lesson.symbols[${index}].code`, symbol.code);
    addField(fields, `lesson.symbols[${index}].meaning`, symbol.meaning);
  });
  addField(fields, "lesson.example.code", level.lesson.example.code);
  addField(fields, "lesson.example.stdout", level.lesson.example.stdout);
  addField(fields, "lesson.example.stderr", level.lesson.example.stderr);
  addField(
    fields,
    "lesson.example.explanation",
    level.lesson.example.explanation,
  );
  addField(fields, "lesson.why", level.lesson.why);
  addField(fields, "challenge.brief", level.challenge.brief);
  addArray(fields, "challenge.allowedTools", level.challenge.allowedTools);
  addArray(
    fields,
    "challenge.successCriteria",
    level.challenge.successCriteria,
  );
  addField(fields, "challenge.starter.code", level.challenge.starter.code);
  addField(fields, "challenge.starter.append", level.challenge.starter.append);
  addArray(fields, "challenge.hints", level.challenge.hints);
  Object.entries(level.challenge.feedback).forEach(
    ([label, message], index) => {
      addField(fields, `challenge.feedback[${index}].label`, label);
      addField(fields, `challenge.feedback[${index}].message`, message);
    },
  );
  addField(fields, "challenge.success", level.challenge.success);
  addField(fields, "reward.xp", String(level.reward.xp));
  addField(fields, "reward.badgeId", level.reward.badgeId);

  return fields;
}
