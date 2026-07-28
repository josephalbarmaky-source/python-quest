export const nearMisses = [
  {
    levelId: 16,
    code: 'supplies = ("rope", "water", "map")\nprint(len(supplies))\nprint(supplies)',
    expectedFailure: "tuple-instead-of-list",
    probe: {
      inputs: [],
      expectedStdout: "3\n['rope', 'water', 'map']",
      actualStdout: "3\n('rope', 'water', 'map')",
    },
  },
  {
    levelId: 17,
    code: 'stops = ["gate", "river", "summit"]\n\nprint(stops[1])\nprint(stops[-1])',
    expectedFailure: "off-by-one-index",
    probe: {
      inputs: [],
      expectedStdout: "gate\nsummit",
      actualStdout: "river\nsummit",
    },
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies = supplies.append(new_item)\nprint(len(supplies))\nprint(supplies[-1])',
    expectedFailure: "assigned-append-result",
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append("new_item")\nprint(len(supplies))\nprint(supplies[-1])',
    expectedFailure: "quoted-new-item",
    probe: {
      inputs: ["torch"],
      expectedStdout: "3\ntorch",
      actualStdout: "3\nnew_item",
    },
  },
  {
    levelId: 19,
    code: 'stops = ["north", "east", "camp"]\n\nprint(stops[0])\nprint(stops[1])\nprint(stops[2])',
    expectedFailure: "manual-repeated-prints",
    probe: {
      inputs: [],
      expectedStdout: "north\neast\ncamp",
      actualStdout: "north\neast\ncamp",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies = [new_item]\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nfor item in supplies:\n    print(f"- {item}")',
    expectedFailure: "replaced-original-list",
    probe: {
      inputs: ["map"],
      expectedStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: map\nLast: map\nCount: 1\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nprint(f"- {supplies[0]}")\nprint(f"- {supplies[1]}")\nprint(f"- {supplies[2]}")',
    expectedFailure: "manual-manifest-prints",
    probe: {
      inputs: ["map"],
      expectedStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nfor item in supplies:\n    print(f"- {item}")\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")',
    expectedFailure: "loop-before-summary",
    probe: {
      inputs: ["map"],
      expectedStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "- rope\n- water\n- map\nFirst: rope\nLast: map\nCount: 3",
    },
  },
];
