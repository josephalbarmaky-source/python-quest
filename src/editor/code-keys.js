// Words and symbols offered as tap keys while typing on a phone.
const KEYWORDS = new Set(
  "and as break class continue def elif else except finally for from if import in is not or raise return try while with True False None".split(
    " ",
  ),
);
const MAX_WORDS = 14;

export const SYMBOL_KEYS = [
  { label: "tab", name: "Indent", insert: "    " },
  ...['""', "()", "=", "+", "-", "*", "/", ":", ",", "."].map((label) => ({
    label,
  })),
  ...["[]", "{}", "<", ">", "!", "#", "%", "_"].map((label) => ({ label })),
];

// Puts the usual spaces around an operator, and joins two-part ones like ==.
export function spacedKey(before, key) {
  const insideText =
    (before.match(/"/g)?.length ?? 0) % 2 ||
    (before.match(/'/g)?.length ?? 0) % 2;
  if (insideText) return { insert: key, remove: 0 };
  if (key === ",") return { insert: ", ", remove: 0 };
  if (key === "!" && /[\w)\]"']$/.test(before))
    return { insert: " !", remove: 0 };
  if (!/^[=+\-*/<>%]$/.test(key)) return { insert: key, remove: 0 };
  if (/[=+\-*/<>%!]$/.test(before)) return { insert: `${key} `, remove: 0 };
  if (/[=+\-*/<>%] $/.test(before) && (key === "=" || /[*/] $/.test(before)))
    return { insert: `${key} `, remove: 1 };
  if (/(^|[([{,:=+\-*/<>%])\s*$/.test(before))
    return { insert: key, remove: 0 };
  return { insert: before.endsWith(" ") ? `${key} ` : ` ${key} `, remove: 0 };
}

// Offers only what the mission already shows: its example and its steps.
export function wordKeys(level, stage) {
  const exercise = stage === "practice" ? level.practice : level.challenge;
  const words = new Set(["print()"]);
  for (const step of [exercise.goal, ...exercise.steps])
    for (const [, snippet] of step.matchAll(/`([^`]+)`/g)) {
      const word = snippet.replace(/^([A-Za-z_]\w*)\(.*\)$/, "$1()");
      if (/^([A-Za-z_][\w.]*(\(\))?|\d+(\.\d+)?)$/.test(word)) words.add(word);
    }
  // Text and notes are left out, so words inside them are not taken as code.
  const code = level.lesson.example.code
    .replace(/#.*$/gm, "")
    .replace(/"""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*'/g, '""');
  const own = new Set(
    [...code.matchAll(/\b(?:def|class)\s+(\w+)/g)].map(([, name]) => name),
  );
  for (const [, name, call] of code.matchAll(
    /(?<![.\w])([A-Za-z_]\w*)(\s*\()?/g,
  )) {
    if (KEYWORDS.has(name)) words.add(name);
    else if (call && !own.has(name)) words.add(`${name}()`);
  }
  return [...words].slice(0, MAX_WORDS).map((label) => ({
    label,
    insert:
      KEYWORDS.has(label) &&
      !["True", "False", "None", "else", "try", "finally"].includes(label)
        ? `${label} `
        : label,
  }));
}
