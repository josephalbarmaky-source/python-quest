export default [
  {
    levelId: 41,
    key: "while-loops/counter",
    reference:
      "limit = int(input())\nnumber = 1\nwhile number <= limit:\n    print(number)\n    number += 1",
    alternative:
      "limit_value =int (input ())\nnumber =1 \nwhile number <=limit_value :\n    print (number )\n    number +=1 ",
    mistake:
      "limit = int(input())\nnumber = 1\nwhile number < limit:\n    print(number)\n    number += 1",
    mistakeReason: "The final value must be included.",
    practice:
      "limit = int(input())\nnumber = 1\nwhile number <= limit:\n    print(number)\n    number += 1",
    teaching:
      "limit = int(input())\nnumber = 1\nwhile number <= limit:\n    print(number)\n    number += 1",
  },
  {
    levelId: 42,
    key: "while-loops/countdown",
    reference:
      'start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Launch")',
    alternative:
      'start_value =int (input ())\nwhile start_value >0 :\n    print (start_value )\n    start_value -=1 \nprint ("Launch")',
    mistake:
      'start = int(input())\nwhile start > 1:\n    print(start)\n    start -= 1\nprint("Launch")',
    mistakeReason: "The countdown must include one.",
    practice:
      'start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Launch")',
    teaching:
      'start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Launch")',
  },
  {
    levelId: 43,
    key: "while-loops/running-total",
    reference:
      'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total += number\n    number += 1\nprint("Sum:", total)',
    alternative:
      'n_value =int (input ())\nnumber =1 \ntotal =0 \nwhile number <=n_value :\n    total +=number \n    number +=1 \nprint ("Sum:",total )',
    mistake:
      'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total = number\n    number += 1\nprint("Sum:", total)',
    mistakeReason: "Replacing the total keeps only the latest number.",
    practice:
      'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total += number\n    number += 1\nprint("Sum:", total)',
    teaching:
      'n = int(input())\nnumber = 1\ntotal = 0\nwhile number <= n:\n    total += number\n    number += 1\nprint("Sum:", total)',
  },
  {
    levelId: 44,
    key: "while-loops/sentinel",
    reference:
      'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint("Total:", total)',
    alternative:
      'total_value =0 \nvalue =int (input ())\nwhile value !=0 :\n    total_value +=value \n    value =int (input ())\nprint ("Total:",total_value )',
    mistake:
      'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += 1\n    value = int(input())\nprint("Total:", total)',
    mistakeReason: "The task adds values, not the number of entries.",
    practice:
      'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint("Total:", total)',
    teaching:
      'total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint("Total:", total)',
  },
  {
    levelId: 45,
    key: "while-loops/retry",
    reference:
      'value = int(input())\nwhile value < 1 or value > 5:\n    value = int(input())\nprint("Accepted:", value)',
    alternative:
      'value_value =int (input ())\nwhile value_value <1 or value_value >5 :\n    value_value =int (input ())\nprint ("Accepted:",value_value )',
    mistake:
      'value = int(input())\nwhile value < 1 and value > 5:\n    value = int(input())\nprint("Accepted:", value)',
    mistakeReason: "No number can be below one and above five simultaneously.",
    practice:
      'value = int(input())\nwhile value < 1 or value > 5:\n    value = int(input())\nprint("Accepted:", value)',
    teaching:
      'value = int(input())\nwhile value < 1 or value > 5:\n    value = int(input())\nprint("Accepted:", value)',
  },
  {
    levelId: 46,
    key: "while-loops/growth",
    reference:
      'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value < target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
    alternative:
      'value_value =int (input ())\ntarget =int (input ())\nsteps =0 \nwhile value_value <target :\n    value_value =value_value *2 \n    steps +=1 \nprint ("Steps:",steps )\nprint ("Value:",value_value )',
    mistake:
      'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value <= target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
    mistakeReason:
      "An exact target is already sufficient and must not be doubled again.",
    practice:
      'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value < target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
    teaching:
      'value = int(input())\ntarget = int(input())\nsteps = 0\nwhile value < target:\n    value = value * 2\n    steps += 1\nprint("Steps:", steps)\nprint("Value:", value)',
  },
  {
    levelId: 47,
    key: "while-loops/digit-count",
    reference:
      'number = int(input())\ncount = 0\nif number == 0:\n    count = 1\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
    alternative:
      'number_value =int (input ())\ncount =0 \nif number_value ==0 :\n    count =1 \nwhile number_value >0 :\n    count +=1 \n    number_value =number_value //10 \nprint ("Digits:",count )',
    mistake:
      'number = int(input())\ncount = 0\nif number == 0:\n    count = 0\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
    mistakeReason: "Zero is still written with one digit.",
    practice:
      'number = int(input())\ncount = 0\nif number == 0:\n    count = 1\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
    teaching:
      'number = int(input())\ncount = 0\nif number == 0:\n    count = 1\nwhile number > 0:\n    count += 1\n    number = number // 10\nprint("Digits:", count)',
  },
  {
    levelId: 48,
    key: "while-loops/session-summary",
    reference:
      'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total / count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
    alternative:
      'count_value =0 \ntotal =0 \nvalue =float (input ())\nwhile value !=-1 :\n    total +=value \n    count_value +=1 \n    value =float (input ())\nif count_value ==0 :\n    average =0 \nelse :\n    average =total /count_value \nprint ("Count:",count_value )\nprint (f"Average: {average :.2f}")',
    mistake:
      'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total * count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
    mistakeReason: "An average divides the sum by the number of measurements.",
    practice:
      'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total / count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
    teaching:
      'count = 0\ntotal = 0\nvalue = float(input())\nwhile value != -1:\n    total += value\n    count += 1\n    value = float(input())\nif count == 0:\n    average = 0\nelse:\n    average = total / count\nprint("Count:", count)\nprint(f"Average: {average:.2f}")',
  },
];
