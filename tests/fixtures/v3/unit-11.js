export default [
  {
    levelId: 75,
    key: "functions/first-function",
    reference: 'def signal():\n    print("Trail ready")\nsignal()\nsignal()',
    alternative: 'def signal():\n    print( "Trail ready")\nsignal()\nsignal()',
    mistake: 'def signal():\n    print("Trail ready")\nsignal()',
    mistakeReason: "The task asks for two calls.",
    practice: 'def signal():\n    print("Route ready")\nsignal()\nsignal()',
    teaching: 'def signal():\n    print("Camp ready")\nsignal()\nsignal()',
  },
  {
    levelId: 76,
    key: "functions/parameter",
    reference:
      'def greet(name):\n    print(f"Hello, {name}")\ngreet("Ari")\ngreet("Mina")',
    alternative:
      'def greet(name):\n    print( f"Hello, {name}")\ngreet("Ari")\ngreet("Mina")',
    mistake:
      'def greet(name):\n    print(f"Hello, Ari")\ngreet("Ari")\ngreet("Mina")',
    mistakeReason: "A hardcoded name prevents reuse for the second caller.",
    practice:
      'def greet(name):\n    print(f"Hello, {name}")\ngreet("Lea")\ngreet("Sol")',
    teaching:
      'def greet(name):\n    print(f"Hello, {name}")\ngreet("Bea")\ngreet("Sol")',
  },
  {
    levelId: 77,
    key: "functions/two-parameters",
    reference:
      'def label(item, quantity):\n    print(f"{quantity} x {item}")\nlabel("map", 2)\nlabel("bottle", 4)',
    alternative:
      'def label(item, quantity):\n    print( f"{quantity} x {item}")\nlabel("map", 2)\nlabel("bottle", 4)',
    mistake:
      'def label(item, quantity):\n    print(f"{item} x {quantity}")\nlabel("map", 2)\nlabel("bottle", 4)',
    mistakeReason: "The output order differs from the parameter order.",
    practice:
      'def label(item, quantity):\n    print(f"{quantity} x {item}")\nlabel("lamp", 5)\nlabel("coat", 1)',
    teaching:
      'def label(item, quantity):\n    print(f"{quantity} x {item}")\nlabel("rope", 3)\nlabel("coat", 1)',
  },
  {
    levelId: 78,
    key: "functions/return",
    reference:
      "def double(number):\n    return number * 2\nvalue = int(input())\nprint(double(value))",
    alternative:
      "def double (number ):\n    return number *2 \nvalue_value =int (input ())\nprint (double (value_value ))",
    mistake:
      "def double(number):\n    return number + 2\nvalue = int(input())\nprint(double(value))",
    mistakeReason:
      "Doubling multiplies the input; it does not add a fixed amount.",
    practice:
      "def double(number):\n    return number * 2\nvalue = int(input())\nprint(double(value))",
    teaching:
      "def double(number):\n    return number * 2\nvalue = int(input())\nprint(double(value))",
  },
  {
    levelId: 79,
    key: "functions/reusable-formula",
    reference:
      'def celsius(fahrenheit):\n    return (fahrenheit - 32) * 5 / 9\nvalue = float(input())\nprint(f"{celsius(value):.1f}")',
    alternative:
      'def celsius (fahrenheit ):\n    return (fahrenheit -32 )*5 /9 \nvalue_value =float (input ())\nprint (f"{celsius (value_value ):.1f}")',
    mistake:
      'def celsius(fahrenheit):\n    return (fahrenheit + 32) * 5 / 9\nvalue = float(input())\nprint(f"{celsius(value):.1f}")',
    mistakeReason: "The conversion first subtracts the freezing-point offset.",
    practice:
      'def celsius(fahrenheit):\n    return (fahrenheit - 32) * 5 / 9\nvalue = float(input())\nprint(f"{celsius(value):.1f}")',
    teaching:
      'def celsius(fahrenheit):\n    return (fahrenheit - 32) * 5 / 9\nvalue = float(input())\nprint(f"{celsius(value):.1f}")',
  },
  {
    levelId: 80,
    key: "functions/default",
    reference:
      'def badge(name, role="learner"):\n    return f"{name}: {role}"\nprint(badge("Ari"))\nprint(badge("Mina", "guide"))',
    alternative:
      'def badge(name, role="learner"):\n    return f"{name}: {role}"\nprint( badge("Ari"))\nprint(badge("Mina", "guide"))',
    mistake:
      'def badge(name, role="learner"):\n    return f"{name}: learner"\nprint(badge("Ari"))\nprint(badge("Mina", "guide"))',
    mistakeReason: "A provided role must override the default.",
    practice:
      'def badge(name, role="learner"):\n    return f"{name}: {role}"\nprint(badge("Lea"))\nprint(badge("Bea", "guide"))',
    teaching:
      'def badge(name, role="learner"):\n    return f"{name}: {role}"\nprint(badge("Sol"))\nprint(badge("Bea", "guide"))',
  },
  {
    levelId: 81,
    key: "functions/local-values",
    reference:
      "def list_total(values):\n    total = 0\n    for value in values:\n        total += value\n    return total\nprint(list_total([2, 3, 5]))\nprint(list_total([7]))",
    alternative:
      "def list_total (values ):\n    total_value =0 \n    for value in values :\n        total_value +=value \n    return total_value \nprint (list_total ([2 ,3 ,5 ]))\nprint (list_total ([7 ]))",
    mistake:
      "def list_total(values):\n    total = 0\n    for value in values:\n        total = value\n    return total\nprint(list_total([2, 3, 5]))\nprint(list_total([7]))",
    mistakeReason:
      "The local total must accumulate all items within each call.",
    practice:
      "def list_total(values):\n    total = 0\n    for value in values:\n        total += value\n    return total\nprint(list_total([1, 4, 6]))\nprint(list_total([8]))",
    teaching:
      "def list_total(values):\n    total = 0\n    for value in values:\n        total += value\n    return total\nprint(list_total([1, 4, 6]))\nprint(list_total([9]))",
  },
  {
    levelId: 82,
    key: "functions/guard-return",
    reference:
      'def average(values):\n    if len(values) == 0:\n        return 0\n    total = 0\n    for value in values:\n        total += value\n    return total / len(values)\nprint(f"{average([3, 6, 9]):.1f}")\nprint(f"{average([]):.1f}")',
    alternative:
      'def average (values ):\n    if len (values )==0 :\n        return 0 \n    total_value =0 \n    for value in values :\n        total_value +=value \n    return total_value /len (values )\nprint (f"{average ([3 ,6 ,9 ]):.1f}")\nprint (f"{average ([]):.1f}")',
    mistake:
      'def average(values):\n    if len(values) == 0:\n        return 1\n    total = 0\n    for value in values:\n        total += value\n    return total / len(values)\nprint(f"{average([3, 6, 9]):.1f}")\nprint(f"{average([]):.1f}")',
    mistakeReason: "The specified empty-list result is zero.",
    practice:
      'def average(values):\n    if len(values) == 0:\n        return 0\n    total = 0\n    for value in values:\n        total += value\n    return total / len(values)\nprint(f"{average([10, 20]):.1f}")\nprint(f"{average([]):.1f}")',
    teaching:
      'def average(values):\n    if len(values) == 0:\n        return 0\n    total = 0\n    for value in values:\n        total += value\n    return total / len(values)\nprint(f"{average([2, 4, 8]):.1f}")\nprint(f"{average([]):.1f}")',
  },
  {
    levelId: 83,
    key: "functions/predicate",
    reference:
      'def in_range(value):\n    return value >= 1 and value <= 5\nvalue = int(input())\nif in_range(value):\n    print("accepted")\nelse:\n    print("retry")',
    alternative:
      'def in_range (value_value ):\n    return value_value >=1 and value_value <=5 \nvalue_value =int (input ())\nif in_range (value_value ):\n    print ("accepted")\nelse :\n    print ("retry")',
    mistake:
      'def in_range(value):\n    return value >= 1 and value < 5\nvalue = int(input())\nif in_range(value):\n    print("accepted")\nelse:\n    print("retry")',
    mistakeReason: "The upper endpoint is included.",
    practice:
      'def in_range(value):\n    return value >= 1 and value <= 5\nvalue = int(input())\nif in_range(value):\n    print("accepted")\nelse:\n    print("retry")',
    teaching:
      'def in_range(value):\n    return value >= 1 and value <= 5\nvalue = int(input())\nif in_range(value):\n    print("accepted")\nelse:\n    print("retry")',
  },
  {
    levelId: 84,
    key: "functions/compose",
    reference:
      'def clean_name(text):\n    return text.strip().lower()\ndef make_label(name):\n    return "Guide: " + name\nraw = input()\nclean = clean_name(raw)\nprint(make_label(clean))',
    alternative:
      'def clean_name (text ):\n    return text .strip ().lower ()\ndef make_label (name ):\n    return "Guide: "+name \nraw_value =input ()\nclean =clean_name (raw_value )\nprint (make_label (clean ))',
    mistake:
      'def clean_name(text):\n    return text.lower()\ndef make_label(name):\n    return "Guide: " + name\nraw = input()\nclean = clean_name(raw)\nprint(make_label(clean))',
    mistakeReason: "The cleaning function must remove edge whitespace.",
    practice:
      'def clean_name(text):\n    return text.strip().lower()\ndef make_label(name):\n    return "Guide: " + name\nraw = input()\nclean = clean_name(raw)\nprint(make_label(clean))',
    teaching:
      'def clean_name(text):\n    return text.strip().lower()\ndef make_label(name):\n    return "Guide: " + name\nraw = input()\nclean = clean_name(raw)\nprint(make_label(clean))',
  },
  {
    levelId: 85,
    key: "functions/copy-transform",
    reference:
      "def doubled(values):\n    result = []\n    for value in values:\n        result.append(value * 2)\n    return result\noriginal = [2, 5, 8]\nprint(doubled(original))\nprint(original)",
    alternative:
      "def doubled(values):\n    result = []\n    for value in values:\n        result.append(value * 2)\n    return result\noriginal = [2, 5, 8]\nprint(doubled(original))\nprint(str(original))",
    mistake:
      "def doubled(values):\n    result = []\n    for value in values:\n        result.append(value + 2)\n    return result\noriginal = [2, 5, 8]\nprint(doubled(original))\nprint(original)",
    mistakeReason: "The function must double every element.",
    practice:
      "def doubled(values):\n    result = []\n    for value in values:\n        result.append(value * 2)\n    return result\noriginal = [4, 7]\nprint(doubled(original))\nprint(original)",
    teaching:
      "def doubled(values):\n    result = []\n    for value in values:\n        result.append(value * 2)\n    return result\noriginal = [1, 3, 6]\nprint(doubled(original))\nprint(original)",
  },
  {
    levelId: 86,
    key: "functions/quote-service",
    reference:
      'def quote(quantity, price):\n    subtotal = quantity * price\n    if quantity >= 5:\n        return subtotal * 0.9\n    return subtotal\nquantity = int(input())\nprice = float(input())\nprint(f"Quote: {quote(quantity, price):.2f}")',
    alternative:
      'def quote (quantity_value ,price ):\n    subtotal =quantity_value *price \n    if quantity_value >=5 :\n        return subtotal *0.9 \n    return subtotal \nquantity_value =int (input ())\nprice =float (input ())\nprint (f"Quote: {quote (quantity_value ,price ):.2f}")',
    mistake:
      'def quote(quantity, price):\n    subtotal = quantity * price\n    if quantity > 5:\n        return subtotal * 0.9\n    return subtotal\nquantity = int(input())\nprice = float(input())\nprint(f"Quote: {quote(quantity, price):.2f}")',
    mistakeReason: "The discount starts at exactly five items.",
    practice:
      'def quote(quantity, price):\n    subtotal = quantity * price\n    if quantity >= 5:\n        return subtotal * 0.9\n    return subtotal\nquantity = int(input())\nprice = float(input())\nprint(f"Quote: {quote(quantity, price):.2f}")',
    teaching:
      'def quote(quantity, price):\n    subtotal = quantity * price\n    if quantity >= 5:\n        return subtotal * 0.9\n    return subtotal\nquantity = int(input())\nprice = float(input())\nprint(f"Quote: {quote(quantity, price):.2f}")',
  },
];
