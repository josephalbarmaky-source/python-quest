export default [
  {
    levelId: 121,
    key: "modules/sqrt",
    reference:
      'import math\nvalue = float(input())\nroot = math.sqrt(value)\nprint(f"Root: {root:.3f}")',
    alternative:
      'import math \nvalue_value =float (input ())\nroot =math .sqrt (value_value )\nprint (f"Root: {root :.3f}")',
    mistake:
      'import math\nvalue = float(input())\nroot = value ** 2\nprint(f"Root: {root:.3f}")',
    mistakeReason: "A square root reverses squaring; it does not square again.",
    practice:
      'import math\nvalue = float(input())\nroot = math.sqrt(value)\nprint(f"Root: {root:.3f}")',
    teaching:
      'import math\nvalue = float(input())\nroot = math.sqrt(value)\nprint(f"Root: {root:.3f}")',
  },
  {
    levelId: 122,
    key: "modules/ceil",
    reference:
      'import math\namount = float(input())\ncapacity = float(input())\ncontainers = math.ceil(amount / capacity)\nprint("Containers:", containers)',
    alternative:
      'import math \namount_value =float (input ())\ncapacity =float (input ())\ncontainers =math .ceil (amount_value /capacity )\nprint ("Containers:",containers )',
    mistake:
      'import math\namount = float(input())\ncapacity = float(input())\ncontainers = int(amount / capacity)\nprint("Containers:", containers)',
    mistakeReason: "Truncation misses a partly filled final container.",
    practice:
      'import math\namount = float(input())\ncapacity = float(input())\ncontainers = math.ceil(amount / capacity)\nprint("Containers:", containers)',
    teaching:
      'import math\namount = float(input())\ncapacity = float(input())\ncontainers = math.ceil(amount / capacity)\nprint("Containers:", containers)',
  },
  {
    levelId: 123,
    key: "modules/random",
    reference:
      "import random\nrandom.seed(7)\nfor index in range(3):\n    print(random.randint(1, 6))",
    alternative:
      "import random \nrandom .seed (7 )\nfor index_value in range (3 ):\n    print (random .randint (1 ,6 ))",
    mistake:
      "import random\nrandom.seed(7)\nfor index in range(3):\n    print(random.randint(1, 1))",
    mistakeReason:
      "The requested experiment draws across all six possible faces.",
    practice:
      "import random\nrandom.seed(13)\nfor index in range(3):\n    print(random.randint(1, 6))",
    teaching:
      "import random\nrandom.seed(11)\nfor index in range(3):\n    print(random.randint(1, 6))",
  },
  {
    levelId: 124,
    key: "modules/mean",
    reference:
      'from statistics import mean\nreadings = [2, 5, 8, 9]\nprint(f"Mean: {mean(readings):.2f}")',
    alternative:
      'from statistics import mean \nreadings_value =[2 ,5 ,8 ,9 ]\nprint (f"Mean: {mean (readings_value ):.2f}")',
    mistake:
      'from statistics import mean\nreadings = [2, 5, 8, 9]\nprint(f"Mean: {len(readings):.2f}")',
    mistakeReason:
      "Count and mean measure different properties of the collection.",
    practice:
      'from statistics import mean\nreadings = [4, 8]\nprint(f"Mean: {mean(readings):.2f}")',
    teaching:
      'from statistics import mean\nreadings = [3, 6, 12]\nprint(f"Mean: {mean(readings):.2f}")',
  },
  {
    levelId: 125,
    key: "modules/alias",
    reference:
      'from statistics import mean as average\nvalues = []\nfor index in range(3):\n    values.append(float(input()))\nprint(f"Average: {average(values):.1f}")',
    alternative:
      'from statistics import mean as average \nvalues_value =[]\nfor index in range (3 ):\n    values_value .append (float (input ()))\nprint (f"Average: {average (values_value ):.1f}")',
    mistake:
      'from statistics import mean as average\nvalues = []\nfor index in range(3):\n    values.append(float(input()))\nprint(f"Average: {len(values):.1f}")',
    mistakeReason:
      "The alias refers to the mean calculation, not the list length.",
    practice:
      'from statistics import mean as average\nvalues = []\nfor index in range(3):\n    values.append(float(input()))\nprint(f"Average: {average(values):.1f}")',
    teaching:
      'from statistics import mean as average\nvalues = []\nfor index in range(3):\n    values.append(float(input()))\nprint(f"Average: {average(values):.1f}")',
  },
  {
    levelId: 126,
    key: "modules/planning-tools",
    reference:
      'import math\nfrom statistics import mean\ndef packs_needed(readings, pack_size):\n    return math.ceil(mean(readings) * 3 / pack_size)\nprint("Packs:", packs_needed([4, 6, 8], 5))',
    alternative:
      'import math\nfrom statistics import mean\ndef packs_needed(readings, pack_size):\n    return math.ceil(mean(readings) * 3 / pack_size)\nprint( "Packs:", packs_needed([4, 6, 8], 5))',
    mistake:
      'import math\nfrom statistics import mean\ndef packs_needed(readings, pack_size):\n    return math.ceil(mean(readings) / pack_size)\nprint("Packs:", packs_needed([4, 6, 8], 5))',
    mistakeReason: "The plan covers three days of typical demand.",
    practice:
      'import math\nfrom statistics import mean\ndef packs_needed(readings, pack_size):\n    return math.ceil(mean(readings) * 3 / pack_size)\nprint("Packs:", packs_needed([5, 7, 9], 6))',
    teaching:
      'import math\nfrom statistics import mean\ndef packs_needed(readings, pack_size):\n    return math.ceil(mean(readings) * 3 / pack_size)\nprint("Packs:", packs_needed([2, 3, 4], 4))',
  },
];
