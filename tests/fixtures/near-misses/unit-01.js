export const nearMisses = [
  {
    levelId: 1,
    code: "print(17)",
    expectedFailure: "requires-string-literal",
    visible: "17",
  },
  {
    levelId: 2,
    code: "print(17)",
    expectedFailure: "missing-operators",
    visible: "17",
  },
  {
    levelId: 2,
    code: "print(17 + 0 * 1)",
    expectedFailure: "dead-operator-shortcut",
    visible: "17",
  },
  {
    levelId: 3,
    code: 'print("north")\ndirection = "north"',
    expectedFailure: "prints-literal",
    visible: "north",
  },
  {
    levelId: 3,
    code: 'direction = "north"\nprint(direction * 0 + "north")',
    expectedFailure: "dead-variable-use",
    visible: "north",
  },
  {
    levelId: 4,
    code: 'name = "Mira"\nrole = "navigator"\nprint(name + " is the " + role)',
    expectedFailure: "uses-string-concatenation",
    visible: "Mira is the navigator",
  },
  {
    levelId: 4,
    code: 'name = "Mira"\nrole = "navigator"\nprint(f"Mira is the navigator{name * 0}{role * 0}")',
    expectedFailure: "hard-coded-f-string-template",
    visible: "Mira is the navigator",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {place} at {level}")',
    expectedFailure: "wrong-output-order",
    visible: "Hero: Nova\nLevel Base Camp at 6",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 6\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
    expectedFailure: "literal-level",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero} Level {level} at {place}")',
    expectedFailure: "one-combined-line",
    visible: "Hero: Nova Level 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 6 * 1\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
    expectedFailure: "dead-level-computation",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: Nova{hero * 0}")\nprint(f"Level 6 at Base Camp{\'\' * level}{place * 0}")',
    expectedFailure: "hard-coded-hero-card-template",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
];
