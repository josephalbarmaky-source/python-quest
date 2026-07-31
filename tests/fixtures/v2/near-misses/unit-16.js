export default {
  90: ['record = "Pine,7"\nprint(record)\nprint("7")'],
  91: [
    'record = " Pine , 7 "\nfields = record.split(",")\nprint(fields[0])\nprint(fields[1])',
  ],
  92: [
    'def safe_score(field):\n    return int(field)\n\nprint(safe_score("7"))',
  ],
  93: [
    'fields = ["7", "bad", "4"]\ntotal = 0\nfor field in fields:\n    if field != "bad":\n        total += int(field)\nprint(total)',
  ],
  94: [
    'records = [" Pine , 7 ", " River , 4 "]\nnames = []\nscores = []\nfor record in records:\n    fields = record.split(",")\nprint(names)\nprint(scores)',
  ],
  95: [
    'scores = [7, 4, 9]\ncount = 3\ntotal = 20\nfor score in scores:\n    print(score)\nprint(f"Count: {count}")\nprint(f"Total: {total}")',
  ],
  96: [
    "def safe_average(total, count):\n    return total / count\n\nprint(safe_average(20, 4))",
  ],
  97: [
    'summary = {"count": 3, "total": 18, "average": 6}\nprint("count: 3")\nprint("total: 18")\nprint("average: 6")',
  ],
  98: [
    'summary = {"count": 3, "total": 18, "average": 6}\nprint("Count: 3\\nTotal: 18\\nAverage: 6")',
  ],
  99: ['print("Count: 3")\nprint("Total: 18")'],
  100: ['print("Count: 3\\nTotal: 18\\nAverage: 6.0")'],
};
