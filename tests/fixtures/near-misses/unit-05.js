export const nearMisses = [
  {
    levelId: 21,
    code: 'hero = {"name" = "Mira", "coins" = 4}\nprint(hero["name"])\nprint(hero["coins"])',
    expectedFailure: "invalid-dictionary-syntax",
  },
  {
    levelId: 22,
    code: 'hero = {"name": "Mira", "coins": 4}\nbonus = int(input())\nhero["coins"] += bonus\nfor key, value in hero.items():\n    print(f"{key}={value}")',
    expectedFailure: "items-one-level-early",
    probe: {
      inputs: ["3"],
      expectedStdout: "name=Mira\ncoins=7",
      actualStdout: "name=Mira\ncoins=7",
    },
  },
  {
    levelId: 23,
    code: "first = int(input())\nsecond = int(input())\npoint = [first, second]\nx, y = point\nprint(x + y)",
    expectedFailure: "list-instead-of-tuple",
    probe: {
      inputs: ["3", "8"],
      expectedStdout: "11",
      actualStdout: "11",
    },
  },
  {
    levelId: 24,
    code: 'first = input()\nsecond = input()\nthird = input()\ncolors = {first: 0, second: 0, third: 0}\nprint(len(colors))\nprint("blue" in colors)',
    expectedFailure: "dictionary-instead-of-set",
    probe: {
      inputs: ["blue", "red", "blue"],
      expectedStdout: "2\nTrue",
      actualStdout: "2\nTrue",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\nprofile["visits"] += 1\nprint(profile)\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint(f"Unique roles: {len(roles)}")',
    expectedFailure: "profile-printed-as-dictionary",
    probe: {
      inputs: ["Mira", "guide", "scout"],
      expectedStdout: "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      actualStdout: "{'name': 'Mira', 'visits': 2}\nCoordinate total: 7\nUnique roles: 2",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = ["guide", first_role, second_role]\nprofile["visits"] += 1\nfor key, value in profile.items():\n    print(f"{key}: {value}")\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint(f"Unique roles: {len(roles)}")',
    expectedFailure: "list-counts-duplicate-roles",
    probe: {
      inputs: ["Mira", "guide", "scout"],
      expectedStdout: "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      actualStdout: "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 3",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\nprofile["visits"] += 1\nfor key, value in profile.items():\n    print(f"{key}: {value}")\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint("Unique roles: 2")',
    expectedFailure: "hard-coded-unique-role-count",
    probe: {
      inputs: ["Bo", "guide", "guide"],
      expectedStdout: "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1",
      actualStdout: "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
    },
  },
];
