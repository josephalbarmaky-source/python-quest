export const nearMisses = [
  {
    levelId: 1,
    code: 'print(17)',
    expectedFailure: "literal-output",
    visible: "Hello, Python!",
  },
  {
    levelId: 2,
    code: 'print(17)',
    expectedFailure: "missing-operators",
    visible: "17",
  },
  {
    levelId: 3,
    code: 'print("north")\ndirection = "north"',
    expectedFailure: "prints-literal",
    visible: "north",
  },
  {
    levelId: 4,
    code: 'name = "Mira"\nrole = "navigator"\nprint(name + " is the " + role)',
    expectedFailure: "uses-string-concatenation",
    visible: "Mira is the navigator",
  },
  {
    levelId: 5,
    code: 'hero = "Nova"\nlevel = 6\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {place} at {level}")',
    expectedFailure: "wrong-output-order",
    visible: "Hero: Nova\nLevel Base Camp at 6",
  },
];
