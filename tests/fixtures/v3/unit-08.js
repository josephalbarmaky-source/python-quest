export default [
  {
    levelId: 49,
    key: "for-loops/zero-range",
    reference:
      "count = int(input())\nfor number in range(count):\n    print(number)",
    alternative:
      "count = int(input())\nfor number in range(count):\n    print(str(number))",
    mistake:
      "count = int(input())\nfor number in range(count + 1):\n    print(number)",
    mistakeReason: "The stop value itself is excluded.",
    practice:
      "count = int(input())\nfor number in range(count):\n    print(number)",
    teaching:
      "count = int(input())\nfor number in range(count):\n    print(number)",
  },
  {
    levelId: 50,
    key: "for-loops/start-stop",
    reference:
      "first = int(input())\nlast = int(input())\nfor number in range(first, last + 1):\n    print(number)",
    alternative:
      "first = int(input())\nlast = int(input())\nfor number in range(first, last + 1):\n    print(str(number))",
    mistake:
      "first = int(input())\nlast = int(input())\nfor number in range(first, last):\n    print(number)",
    mistakeReason: "Without the extra one, the final number is omitted.",
    practice:
      "first = int(input())\nlast = int(input())\nfor number in range(first, last + 1):\n    print(number)",
    teaching:
      "first = int(input())\nlast = int(input())\nfor number in range(first, last + 1):\n    print(number)",
  },
  {
    levelId: 51,
    key: "for-loops/squares",
    reference:
      "n = int(input())\nfor number in range(1, n + 1):\n    print(number, number ** 2)",
    alternative:
      "n_value =int (input ())\nfor number in range (1 ,n_value +1 ):\n    print (number ,number **2 )",
    mistake:
      "n = int(input())\nfor number in range(1, n + 1):\n    print(number, number * 2)",
    mistakeReason:
      "Squaring and doubling agree at two but not at other values.",
    practice:
      "n = int(input())\nfor number in range(1, n + 1):\n    print(number, number ** 2)",
    teaching:
      "n = int(input())\nfor number in range(1, n + 1):\n    print(number, number ** 2)",
  },
  {
    levelId: 52,
    key: "for-loops/even-filter",
    reference:
      "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 0:\n        print(number)",
    alternative:
      "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 0:\n        print(str(number))",
    mistake:
      "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 1:\n        print(number)",
    mistakeReason: "The filter must keep even candidates.",
    practice:
      "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 0:\n        print(number)",
    teaching:
      "n = int(input())\nfor number in range(1, n + 1):\n    if number % 2 == 0:\n        print(number)",
  },
  {
    levelId: 53,
    key: "for-loops/product",
    reference:
      'n = int(input())\nproduct = 1\nfor number in range(1, n + 1):\n    product = product * number\nprint("Factorial:", product)',
    alternative:
      'n_value =int (input ())\nproduct =1 \nfor number in range (1 ,n_value +1 ):\n    product =product *number \nprint ("Factorial:",product )',
    mistake:
      'n = int(input())\nproduct = 0\nfor number in range(1, n + 1):\n    product = product * number\nprint("Factorial:", product)',
    mistakeReason: "Zero is not the identity for multiplication.",
    practice:
      'n = int(input())\nproduct = 1\nfor number in range(1, n + 1):\n    product = product * number\nprint("Factorial:", product)',
    teaching:
      'n = int(input())\nproduct = 1\nfor number in range(1, n + 1):\n    product = product * number\nprint("Factorial:", product)',
  },
  {
    levelId: 54,
    key: "for-loops/fixed-readings",
    reference:
      'count = int(input())\ntotal = 0\nfor index in range(count):\n    reading = float(input())\n    total += reading\naverage = total / count\nprint(f"Average: {average:.2f}")',
    alternative:
      'count_value =int (input ())\ntotal =0 \nfor index in range (count_value ):\n    reading =float (input ())\n    total +=reading \naverage =total /count_value \nprint (f"Average: {average :.2f}")',
    mistake:
      'count = int(input())\ntotal = 0\nfor index in range(count):\n    reading = float(input())\n    total = reading\naverage = total / count\nprint(f"Average: {average:.2f}")',
    mistakeReason: "An accumulator must retain earlier readings.",
    practice:
      'count = int(input())\ntotal = 0\nfor index in range(count):\n    reading = float(input())\n    total += reading\naverage = total / count\nprint(f"Average: {average:.2f}")',
    teaching:
      'count = int(input())\ntotal = 0\nfor index in range(count):\n    reading = float(input())\n    total += reading\naverage = total / count\nprint(f"Average: {average:.2f}")',
  },
  {
    levelId: 55,
    key: "for-loops/grid",
    reference:
      "rows = int(input())\ncolumns = int(input())\nfor row in range(1, rows + 1):\n    for column in range(1, columns + 1):\n        print(row, column)",
    alternative:
      "rows_value =int (input ())\ncolumns =int (input ())\nfor row in range (1 ,rows_value +1 ):\n    for column in range (1 ,columns +1 ):\n        print (row ,column )",
    mistake:
      "rows = int(input())\ncolumns = int(input())\nfor row in range(1, rows + 1):\n    for column in range(1, columns):\n        print(row, column)",
    mistakeReason: "The last column is required on every row.",
    practice:
      "rows = int(input())\ncolumns = int(input())\nfor row in range(1, rows + 1):\n    for column in range(1, columns + 1):\n        print(row, column)",
    teaching:
      "rows = int(input())\ncolumns = int(input())\nfor row in range(1, rows + 1):\n    for column in range(1, columns + 1):\n        print(row, column)",
  },
  {
    levelId: 56,
    key: "for-loops/times-table",
    reference:
      'base = int(input())\ncount = int(input())\ntotal = 0\nfor index in range(1, count + 1):\n    product = base * index\n    print(f"{base} x {index} = {product}")\n    total += product\nprint("Total:", total)',
    alternative:
      'base_value =int (input ())\ncount =int (input ())\ntotal =0 \nfor index in range (1 ,count +1 ):\n    product =base_value *index \n    print (f"{base_value } x {index } = {product }")\n    total +=product \nprint ("Total:",total )',
    mistake:
      'base = int(input())\ncount = int(input())\ntotal = 0\nfor index in range(1, count + 1):\n    product = base * index\n    print(f"{base} x {index} = {product}")\n    total += index\nprint("Total:", total)',
    mistakeReason: "The report total adds the products, not their row numbers.",
    practice:
      'base = int(input())\ncount = int(input())\ntotal = 0\nfor index in range(1, count + 1):\n    product = base * index\n    print(f"{base} x {index} = {product}")\n    total += product\nprint("Total:", total)',
    teaching:
      'base = int(input())\ncount = int(input())\ntotal = 0\nfor index in range(1, count + 1):\n    product = base * index\n    print(f"{base} x {index} = {product}")\n    total += product\nprint("Total:", total)',
  },
];
