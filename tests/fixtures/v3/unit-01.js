export default [
  {
    levelId: 1,
    key: "variables-input/profit",
    reference:
      "revenue = 98456\ncosts = 45000\nprofit = revenue - costs\nprint(profit)",
    alternative:
      "revenue = 98456\ncosts = 45000\nprofit = revenue - costs\nprint( profit )",
    mistake:
      "revenue = 98456\ncosts = 45000\nprofit = revenue + costs\nprint(profit)",
    mistakeReason:
      "Adding costs overstates profit; expenses must be subtracted.",
    practice:
      "revenue = 71000\ncosts = 27000\nprofit = revenue - costs\nprint(profit)",
    teaching:
      "revenue = 62000\ncosts = 27000\nprofit = revenue - costs\nprint(profit)",
  },
  {
    levelId: 2,
    key: "variables-input/typed-input",
    reference:
      "last_name = input()\nage = int(input())\ncurrent_temperature = float(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
    alternative:
      'last_name = input("Family name: ")\nage = int(input("Age: "))\ncurrent_temperature = float(input("Temperature: "))\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)',
    mistake:
      "last_name = input()\nage = int(input())\ncurrent_temperature = int(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
    mistakeReason:
      "Temperature may include a decimal; int cannot parse that input.",
    practice:
      "last_name = input()\nage = int(input())\ncurrent_temperature = float(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
    teaching:
      "last_name = input()\nage = int(input())\ncurrent_temperature = float(input())\nprint(last_name)\nprint(age)\nprint(current_temperature)\nprint(last_name, age, current_temperature)",
  },
  {
    levelId: 3,
    key: "variables-input/operators",
    reference:
      "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
    alternative:
      "a_value =int (input ())\nb =int (input ())\nprint (a_value +b )\nprint (a_value -b )\nprint (a_value *b )\nprint (a_value /b )\nprint (a_value //b )\nprint (a_value %b )\nprint (a_value **b )",
    mistake:
      "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a // b)\nprint(a ** b)",
    mistakeReason: "The quotient and remainder answer different questions.",
    practice:
      "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
    teaching:
      "a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
  },
  {
    levelId: 4,
    key: "variables-input/decimal-division",
    reference:
      'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.2f}")',
    alternative:
      'a = int(input())\nb = int(input())\nprint(format(a / b, ".2f"))',
    mistake:
      'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.1f}")',
    mistakeReason:
      "One decimal place fails the explicit two-place display requirement.",
    practice:
      'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.2f}")',
    teaching:
      'numerator = int(input())\ndenominator = int(input())\nresult = numerator / denominator\nprint(f"{result:.2f}")',
  },
  {
    levelId: 5,
    key: "variables-input/currency",
    reference:
      'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * pound_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
    alternative:
      'usd_value =float (input ())\ndirham_rate =3.67 \npound_rate =0.72 \ndirham =usd_value *dirham_rate \npounds =usd_value *pound_rate \nprint (f"Dirham: {dirham :.1f}")\nprint (f"Pounds: {pounds :.1f}")',
    mistake:
      'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * dirham_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
    mistakeReason: "Each currency needs its own rate.",
    practice:
      'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * pound_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
    teaching:
      'usd = float(input())\ndirham_rate = 3.67\npound_rate = 0.72\ndirham = usd * dirham_rate\npounds = usd * pound_rate\nprint(f"Dirham: {dirham:.1f}")\nprint(f"Pounds: {pounds:.1f}")',
  },
];
