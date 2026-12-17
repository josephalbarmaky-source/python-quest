export default [
  {
    levelId: 97,
    key: "tuples-sets/tuple",
    reference: 'point = (3, 4)\nprint(f"x={point[0]}")\nprint(f"y={point[1]}")',
    alternative:
      'point_value =(3 ,4 )\nprint (f"x={point_value [0 ]}")\nprint (f"y={point_value [1 ]}")',
    mistake: 'point = (3, 4)\nprint(f"x={point[0]}")\nprint(f"y={point[0]}")',
    mistakeReason: "The y coordinate is the second tuple item.",
    practice: 'point = (2, 7)\nprint(f"x={point[0]}")\nprint(f"y={point[1]}")',
    teaching: 'point = (5, 8)\nprint(f"x={point[0]}")\nprint(f"y={point[1]}")',
  },
  {
    levelId: 98,
    key: "tuples-sets/unpack",
    reference:
      'dimensions = (6, 4)\nwidth, height = dimensions\nprint("Area:", width * height)\nprint("Perimeter:", 2 * (width + height))',
    alternative:
      'dimensions_value =(6 ,4 )\nwidth ,height =dimensions_value \nprint ("Area:",width *height )\nprint ("Perimeter:",2 *(width +height ))',
    mistake:
      'dimensions = (6, 4)\nwidth, height = dimensions\nprint("Area:", width * height)\nprint("Perimeter:", width + height)',
    mistakeReason: "Perimeter includes two widths and two heights.",
    practice:
      'dimensions = (8, 2)\nwidth, height = dimensions\nprint("Area:", width * height)\nprint("Perimeter:", 2 * (width + height))',
    teaching:
      'dimensions = (5, 3)\nwidth, height = dimensions\nprint("Area:", width * height)\nprint("Perimeter:", 2 * (width + height))',
  },
  {
    levelId: 99,
    key: "tuples-sets/return-pair",
    reference:
      'def split_minutes(total):\n    return (total // 60, total % 60)\ntotal = int(input())\nhours, minutes = split_minutes(total)\nprint(f"{hours} hours and {minutes} minutes")',
    alternative:
      'def split_minutes (total_value ):\n    return (total_value //60 ,total_value %60 )\ntotal_value =int (input ())\nhours ,minutes =split_minutes (total_value )\nprint (f"{hours } hours and {minutes } minutes")',
    mistake:
      'def split_minutes(total):\n    return (total // 60, total // 60)\ntotal = int(input())\nhours, minutes = split_minutes(total)\nprint(f"{hours} hours and {minutes} minutes")',
    mistakeReason: "The second tuple item must be the remainder.",
    practice:
      'def split_minutes(total):\n    return (total // 60, total % 60)\ntotal = int(input())\nhours, minutes = split_minutes(total)\nprint(f"{hours} hours and {minutes} minutes")',
    teaching:
      'def split_minutes(total):\n    return (total // 60, total % 60)\ntotal = int(input())\nhours, minutes = split_minutes(total)\nprint(f"{hours} hours and {minutes} minutes")',
  },
  {
    levelId: 100,
    key: "tuples-sets/unique",
    reference:
      'tags = {"map", "rope", "map", "water", "rope"}\nprint("Unique:", len(tags))\nprint("water" in tags)',
    alternative:
      'tags_value ={"map","rope","map","water","rope"}\nprint ("Unique:",len (tags_value ))\nprint ("water"in tags_value )',
    mistake:
      'tags = {"map", "rope", "map", "water", "rope"}\nprint("Unique:", len(tags) + 2)\nprint("water" in tags)',
    mistakeReason: "Duplicate entries do not increase set size.",
    practice:
      'tags = {"lamp", "food", "lamp", "coat", "food"}\nprint("Unique:", len(tags))\nprint("coat" in tags)',
    teaching:
      'tags = {"tent", "food", "tent", "coat", "food"}\nprint("Unique:", len(tags))\nprint("coat" in tags)',
  },
  {
    levelId: 101,
    key: "tuples-sets/set-membership",
    reference:
      'allowed = {"red", "green", "blue"}\ncolour = input().strip().lower()\nif colour in allowed:\n    print("allowed")\nelse:\n    print("unknown")',
    alternative:
      'allowed_value ={"red","green","blue"}\ncolour =input ().strip ().lower ()\nif colour in allowed_value :\n    print ("allowed")\nelse :\n    print ("unknown")',
    mistake:
      'allowed = {"red", "green", "blue"}\ncolour = input().strip().lower()\nif colour not in allowed:\n    print("allowed")\nelse:\n    print("unknown")',
    mistakeReason:
      "Membership selects the allowed colours, not the unknown ones.",
    practice:
      'allowed = {"red", "green", "blue"}\ncolour = input().strip().lower()\nif colour in allowed:\n    print("allowed")\nelse:\n    print("unknown")',
    teaching:
      'allowed = {"red", "green", "blue"}\ncolour = input().strip().lower()\nif colour in allowed:\n    print("allowed")\nelse:\n    print("unknown")',
  },
  {
    levelId: 102,
    key: "tuples-sets/collection-choice",
    reference:
      'points = [(3, 4), (0, 2), (6, 8)]\nfor x, y in points:\n    distance = (x ** 2 + y ** 2) ** 0.5\n    print(f"{distance:.1f}")\nallowed = {"walk", "cycle"}\nmode = input()\nprint(mode in allowed)',
    alternative:
      'points_value =[(3 ,4 ),(0 ,2 ),(6 ,8 )]\nfor x ,y in points_value :\n    distance =(x **2 +y **2 )**0.5 \n    print (f"{distance :.1f}")\nallowed ={"walk","cycle"}\nmode =input ()\nprint (mode in allowed )',
    mistake:
      'points = [(3, 4), (0, 2), (6, 8)]\nfor x, y in points:\n    distance = (x ** 2 + y) ** 0.5\n    print(f"{distance:.1f}")\nallowed = {"walk", "cycle"}\nmode = input()\nprint(mode in allowed)',
    mistakeReason: "Both coordinate differences must be squared.",
    practice:
      'points = [(0, 5), (8, 6)]\nfor x, y in points:\n    distance = (x ** 2 + y ** 2) ** 0.5\n    print(f"{distance:.1f}")\nallowed = {"walk", "cycle"}\nmode = input()\nprint(mode in allowed)',
    teaching:
      'points = [(0, 5), (8, 6)]\nfor x, y in points:\n    distance = (x ** 2 + y ** 2) ** 0.5\n    print(f"{distance:.1f}")\nallowed = {"walk", "cycle"}\nmode = input()\nprint(mode in allowed)',
  },
];
