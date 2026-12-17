export default [
  {
    levelId: 57,
    key: "lists/literal",
    reference: 'supplies = ["water", "map", "torch"]\nprint(supplies)',
    alternative: 'supplies = ["water", "map", "torch"]\nprint(str(supplies))',
    mistake: 'supplies = ["torch", "map", "water"]\nprint(supplies)',
    mistakeReason: "List order is part of the requested data.",
    practice: 'supplies = ["tent", "food", "coat"]\nprint(supplies)',
    teaching: 'supplies = ["rope", "food", "coat"]\nprint(supplies)',
  },
  {
    levelId: 58,
    key: "lists/length",
    reference:
      'items = ["rope", "map", "water", "coat"]\nprint("Count:", len(items))',
    alternative:
      'items_value =["rope","map","water","coat"]\nprint ("Count:",len (items_value ))',
    mistake:
      'items = ["rope", "map", "water", "coat"]\nprint("Count:", len(items) - 1)',
    mistakeReason:
      "Length counts all items rather than reporting the last index.",
    practice: 'items = ["food", "tent"]\nprint("Count:", len(items))',
    teaching: 'items = ["food", "tent", "lamp"]\nprint("Count:", len(items))',
  },
  {
    levelId: 59,
    key: "lists/index",
    reference:
      'route = ["gate", "bridge", "forest", "summit"]\nprint(route[0])\nprint(route[len(route) - 1])',
    alternative:
      'route_value =["gate","bridge","forest","summit"]\nprint (route_value [0 ])\nprint (route_value [len (route_value )-1 ])',
    mistake:
      'route = ["gate", "bridge", "forest", "summit"]\nprint(route[1])\nprint(route[len(route) - 1])',
    mistakeReason: "Index one selects the second item, not the first.",
    practice:
      'route = ["home", "river", "hill", "camp"]\nprint(route[0])\nprint(route[len(route) - 1])',
    teaching:
      'route = ["start", "river", "hill", "camp"]\nprint(route[0])\nprint(route[len(route) - 1])',
  },
  {
    levelId: 60,
    key: "lists/update",
    reference:
      'items = ["water", "old map", "torch"]\nitems[1] = "new map"\nprint(items)\nprint(len(items))',
    alternative:
      'items_value =["water","old map","torch"]\nitems_value [1 ]="new map"\nprint (items_value )\nprint (len (items_value ))',
    mistake:
      'items = ["water", "old map", "torch"]\nitems[0] = "new map"\nprint(items)\nprint(len(items))',
    mistakeReason:
      "The map is at index one; replacing index zero changes the wrong item.",
    practice:
      'items = ["rope", "small coat", "torch"]\nitems[1] = "warm coat"\nprint(items)\nprint(len(items))',
    teaching:
      'items = ["food", "small coat", "torch"]\nitems[1] = "warm coat"\nprint(items)\nprint(len(items))',
  },
  {
    levelId: 61,
    key: "lists/append",
    reference:
      'items = ["map", "water"]\nitem = input()\nitems.append(item)\nprint(items)\nprint(len(items))',
    alternative:
      'items_value =["map","water"]\nitem =input ()\nitems_value .append (item )\nprint (items_value )\nprint (len (items_value ))',
    mistake:
      'items = ["map", "water"]\nitem = input()\nitems.append("item")\nprint(items)\nprint(len(items))',
    mistakeReason:
      "Quote marks would append the word item instead of the entered value.",
    practice:
      'items = ["map", "water"]\nitem = input()\nitems.append(item)\nprint(items)\nprint(len(items))',
    teaching:
      'items = ["map", "water"]\nitem = input()\nitems.append(item)\nprint(items)\nprint(len(items))',
  },
  {
    levelId: 62,
    key: "lists/iterate",
    reference:
      'route = ["north", "east", "camp"]\nfor stop in route:\n    print(stop)\nprint("Stops:", len(route))',
    alternative:
      'route_value =["north","east","camp"]\nfor stop in route_value :\n    print (stop )\nprint ("Stops:",len (route_value ))',
    mistake:
      'route = ["north", "east", "camp"]\nfor stop in route:\n    print(route)\nprint("Stops:", len(route))',
    mistakeReason:
      "Inside the loop, display the current item rather than the entire list.",
    practice:
      'route = ["gate", "bridge", "lake"]\nfor stop in route:\n    print(stop)\nprint("Stops:", len(route))',
    teaching:
      'route = ["gate", "bridge", "hill"]\nfor stop in route:\n    print(stop)\nprint("Stops:", len(route))',
  },
  {
    levelId: 63,
    key: "lists/list-total",
    reference:
      'readings = [4, 7, 3, 6]\ntotal = 0\nfor reading in readings:\n    total += reading\nprint("Total:", total)\nprint(f"Average: {total / len(readings):.2f}")',
    alternative:
      'readings_value =[4 ,7 ,3 ,6 ]\ntotal =0 \nfor reading in readings_value :\n    total +=reading \nprint ("Total:",total )\nprint (f"Average: {total /len (readings_value ):.2f}")',
    mistake:
      'readings = [4, 7, 3, 6]\ntotal = 0\nfor reading in readings:\n    total = reading\nprint("Total:", total)\nprint(f"Average: {total / len(readings):.2f}")',
    mistakeReason: "Assigning the latest reading loses the running sum.",
    practice:
      'readings = [10, 6]\ntotal = 0\nfor reading in readings:\n    total += reading\nprint("Total:", total)\nprint(f"Average: {total / len(readings):.2f}")',
    teaching:
      'readings = [2, 8, 5]\ntotal = 0\nfor reading in readings:\n    total += reading\nprint("Total:", total)\nprint(f"Average: {total / len(readings):.2f}")',
  },
  {
    levelId: 64,
    key: "lists/filter",
    reference:
      "values = [3, 8, 1, 10, 5]\nselected = []\nfor value in values:\n    if value >= 5:\n        selected.append(value)\nprint(selected)\nprint(values)",
    alternative:
      "values = [3, 8, 1, 10, 5]\nselected = []\nfor value in values:\n    if value >= 5:\n        selected.append(value)\nprint(selected)\nprint(str(values))",
    mistake:
      "values = [3, 8, 1, 10, 5]\nselected = []\nfor value in values:\n    if value > 5:\n        selected.append(value)\nprint(selected)\nprint(values)",
    mistakeReason: "The filter includes the boundary value five.",
    practice:
      "values = [5, 1, 7]\nselected = []\nfor value in values:\n    if value >= 5:\n        selected.append(value)\nprint(selected)\nprint(values)",
    teaching:
      "values = [2, 6, 9, 4]\nselected = []\nfor value in values:\n    if value >= 5:\n        selected.append(value)\nprint(selected)\nprint(values)",
  },
  {
    levelId: 65,
    key: "lists/search",
    reference:
      'items = ["rope", "map", "water"]\ntarget = input()\nfound = False\nfor item in items:\n    if item == target:\n        found = True\nprint("Found:", found)',
    alternative:
      'items_value =["rope","map","water"]\ntarget =input ()\nfound =False \nfor item in items_value :\n    if item ==target :\n        found =True \nprint ("Found:",found )',
    mistake:
      'items = ["rope", "map", "water"]\ntarget = input()\nfound = False\nfor item in items:\n    if item == target:\n        found = False\nprint("Found:", found)',
    mistakeReason:
      "A successful comparison must record that a match was found.",
    practice:
      'items = ["rope", "map", "water"]\ntarget = input()\nfound = False\nfor item in items:\n    if item == target:\n        found = True\nprint("Found:", found)',
    teaching:
      'items = ["rope", "map", "water"]\ntarget = input()\nfound = False\nfor item in items:\n    if item == target:\n        found = True\nprint("Found:", found)',
  },
  {
    levelId: 66,
    key: "lists/packing",
    reference:
      'count = int(input())\nitems = []\nfor index in range(count):\n    items.append(input())\nprint("Packed:", len(items))\nfor item in items:\n    print(item)',
    alternative:
      'count = int(input())\nitems = []\nfor index in range(count):\n    items.append(input())\nprint("Packed:", len(items))\nfor item in items:\n    print(str(item))',
    mistake:
      'count = int(input())\nitems = []\nfor index in range(count - 1):\n    items.append(input())\nprint("Packed:", len(items))\nfor item in items:\n    print(item)',
    mistakeReason: "Every entered item must be collected before the report.",
    practice:
      'count = int(input())\nitems = []\nfor index in range(count):\n    items.append(input())\nprint("Packed:", len(items))\nfor item in items:\n    print(item)',
    teaching:
      'count = int(input())\nitems = []\nfor index in range(count):\n    items.append(input())\nprint("Packed:", len(items))\nfor item in items:\n    print(item)',
  },
];
