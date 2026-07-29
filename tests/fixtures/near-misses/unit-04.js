export const nearMisses = [
  {
    levelId: 16,
    code: 'supplies = ["rope", "map", "water"]\nprint(len(supplies))\nprint(supplies)',
    caseId: "tuple-instead-of-list",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "3\n['rope', 'water', 'map']",
      actualStdout: "3\n('rope', 'water', 'map')",
    },
  },
  {
    levelId: 17,
    code: 'stops = ["gate", "river", "summit"]\n\nprint(stops[1])\nprint(stops[-1])',
    caseId: "off-by-one-index",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "gate\nsummit",
      actualStdout: "river\nsummit",
    },
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append(new_item)\nprint(len(supplies))\nprint(supplies[0])',
    caseId: "assigned-append-result",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append("new_item")\nprint(len(supplies))\nprint(supplies[-1])',
    caseId: "quoted-new-item",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["torch"],
      expectedStdout: "3\ntorch",
      actualStdout: "3\nnew_item",
    },
  },
  {
    levelId: 19,
    code: 'stops = ["north", "east", "camp"]\n\nprint(stops[0])\nprint(stops[1])\nprint(stops[2])',
    caseId: "manual-repeated-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "north\neast\ncamp",
      actualStdout: "north\neast\ncamp",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies = [new_item]\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nfor item in supplies:\n    print(f"- {item}")',
    caseId: "replaced-original-list",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: map\nLast: map\nCount: 1\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nprint(f"- {supplies[0]}")\nprint(f"- {supplies[1]}")\nprint(f"- {supplies[2]}")',
    caseId: "manual-manifest-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nfor item in supplies:\n    print(f"- {item}")\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")',
    caseId: "loop-before-summary",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "- rope\n- water\n- map\nFirst: rope\nLast: map\nCount: 3",
    },
  },
];
