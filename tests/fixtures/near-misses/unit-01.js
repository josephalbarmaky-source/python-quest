export const nearMisses = [
  {
    levelId: 1,
    code: 'print("Hello, Python?")',
    caseId: "requires-string-literal",
    expectedFailure: "visible_mismatch",
    visible: "Hello, Python?",
  },
  {
    levelId: 2,
    code: "print(17)",
    caseId: "missing-operators",

    expectedFailure: "missing_requirement",
    visible: "17",
  },
  {
    levelId: 2,
    code: "print(17 + 0 * 1)",
    caseId: "dead-operator-shortcut",

    expectedFailure: "missing_requirement",
    visible: "17",
  },
  {
    levelId: 3,
    code: 'print("north")\ndirection = "north"',
    caseId: "prints-literal",

    expectedFailure: "missing_requirement",
    visible: "north",
  },
  {
    levelId: 3,
    code: 'direction = "north"\nprint(direction * 0 + "north")',
    caseId: "dead-variable-use",

    expectedFailure: "missing_requirement",
    visible: "north",
  },
  {
    levelId: 4,
    code: 'name = "Mira"\nrole = "navigator"\nprint(name + " is the " + role)',
    caseId: "uses-string-concatenation",

    expectedFailure: "missing_requirement",
    visible: "Mira is the navigator",
  },
  {
    levelId: 4,
    code: 'name = "Mira"\nrole = "navigator"\nprint(f"Mira is the navigator{name * 0}{role * 0}")',
    caseId: "hard-coded-f-string-template",

    expectedFailure: "missing_requirement",
    visible: "Mira is the navigator",
  },
  {
    levelId: 5,
    caseId: "wrong-output-order",
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Level {level} at {place}")\nprint(f"Hero: {hero}")',
    expectedFailure: "visible_mismatch",
    visible: "Level 6 at Base Camp\nHero: Nova",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 6\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
    caseId: "literal-level",

    expectedFailure: "missing_requirement",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero} Level {level} at {place}")',
    caseId: "one-combined-line",

    expectedFailure: "missing_requirement",
    visible: "Hero: Nova Level 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 6 * 1\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
    caseId: "dead-level-computation",

    expectedFailure: "missing_requirement",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: Nova{hero * 0}")\nprint(f"Level 6 at Base Camp{\'\' * level}{place * 0}")',
    caseId: "hard-coded-hero-card-template",

    expectedFailure: "missing_requirement",
    visible: "Hero: Nova\nLevel 6 at Base Camp",
  },
];
