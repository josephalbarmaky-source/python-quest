export default [
  {
    levelId: 32,
    key: "decisions/single-if",
    reference:
      'score = int(input())\nif score >= 80:\n    print("Badge earned")\nprint("Checked")',
    alternative:
      'score_value =int (input ())\nif score_value >=80 :\n    print ("Badge earned")\nprint ("Checked")',
    mistake:
      'score = int(input())\nif score > 80:\n    print("Badge earned")\nprint("Checked")',
    mistakeReason: "The boundary score of eighty also earns the badge.",
    practice:
      'score = int(input())\nif score >= 80:\n    print("Badge earned")\nprint("Checked")',
    teaching:
      'score = int(input())\nif score >= 80:\n    print("Badge earned")\nprint("Checked")',
  },
  {
    levelId: 33,
    key: "decisions/two-paths",
    reference:
      'age = int(input())\nif age >= 18:\n    print("adult")\nelse:\n    print("junior")',
    alternative:
      'age_value =int (input ())\nif age_value >=18 :\n    print ("adult")\nelse :\n    print ("junior")',
    mistake:
      'age = int(input())\nif age > 18:\n    print("adult")\nelse:\n    print("junior")',
    mistakeReason: "The adult branch begins at eighteen.",
    practice:
      'age = int(input())\nif age >= 18:\n    print("adult")\nelse:\n    print("junior")',
    teaching:
      'age = int(input())\nif age >= 18:\n    print("adult")\nelse:\n    print("junior")',
  },
  {
    levelId: 34,
    key: "decisions/three-categories",
    reference:
      'score = int(input())\nif score >= 90:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
    alternative:
      'score_value =int (input ())\nif score_value >=90 :\n    print ("excellent")\nelif score_value >=60 :\n    print ("pass")\nelse :\n    print ("retry")',
    mistake:
      'score = int(input())\nif score >= 60:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
    mistakeReason: "The top branch must not swallow the middle category.",
    practice:
      'score = int(input())\nif score >= 90:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
    teaching:
      'score = int(input())\nif score >= 90:\n    print("excellent")\nelif score >= 60:\n    print("pass")\nelse:\n    print("retry")',
  },
  {
    levelId: 35,
    key: "decisions/discount",
    reference:
      'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal - discount\nprint(f"Pay: {pay:.2f}")',
    alternative:
      'subtotal_value =float (input ())\nif subtotal_value >=100 :\n    discount =subtotal_value *0.10 \nelse :\n    discount =0 \npay =subtotal_value -discount \nprint (f"Pay: {pay :.2f}")',
    mistake:
      'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal + discount\nprint(f"Pay: {pay:.2f}")',
    mistakeReason: "A discount reduces the amount due.",
    practice:
      'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal - discount\nprint(f"Pay: {pay:.2f}")',
    teaching:
      'subtotal = float(input())\nif subtotal >= 100:\n    discount = subtotal * 0.10\nelse:\n    discount = 0\npay = subtotal - discount\nprint(f"Pay: {pay:.2f}")',
  },
  {
    levelId: 36,
    key: "decisions/nested",
    reference:
      'member = input()\npoints = int(input())\nif member == "yes":\n    if points >= 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
    alternative:
      'member_value =input ()\npoints =int (input ())\nif member_value =="yes":\n    if points >=50 :\n        print ("reward")\n    else :\n        print ("collect")\nelse :\n    print ("join")',
    mistake:
      'member = input()\npoints = int(input())\nif member == "yes":\n    if points > 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
    mistakeReason: "The inner reward boundary includes fifty points.",
    practice:
      'member = input()\npoints = int(input())\nif member == "yes":\n    if points >= 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
    teaching:
      'member = input()\npoints = int(input())\nif member == "yes":\n    if points >= 50:\n        print("reward")\n    else:\n        print("collect")\nelse:\n    print("join")',
  },
  {
    levelId: 37,
    key: "decisions/parity",
    reference:
      'number = int(input())\nif number % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
    alternative:
      'number_value =int (input ())\nif number_value %2 ==0 :\n    print ("even")\nelse :\n    print ("odd")',
    mistake:
      'number = int(input())\nif number % 2 == 1:\n    print("even")\nelse:\n    print("odd")',
    mistakeReason: "That condition swaps the classifications.",
    practice:
      'number = int(input())\nif number % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
    teaching:
      'number = int(input())\nif number % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
  },
  {
    levelId: 38,
    key: "decisions/maximum",
    reference:
      'a = float(input())\nb = float(input())\nif a >= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
    alternative:
      'a_value =float (input ())\nb =float (input ())\nif a_value >=b :\n    larger =a_value \nelse :\n    larger =b \nprint (f"Larger: {larger :.1f}")',
    mistake:
      'a = float(input())\nb = float(input())\nif a <= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
    mistakeReason: "Reversing the comparison selects the smaller value.",
    practice:
      'a = float(input())\nb = float(input())\nif a >= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
    teaching:
      'a = float(input())\nb = float(input())\nif a >= b:\n    larger = a\nelse:\n    larger = b\nprint(f"Larger: {larger:.1f}")',
  },
  {
    levelId: 39,
    key: "decisions/safe-division",
    reference:
      'numerator = float(input())\ndenominator = float(input())\nif denominator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
    alternative:
      'numerator_value =float (input ())\ndenominator =float (input ())\nif denominator ==0 :\n    print ("Cannot divide")\nelse :\n    print (f"{numerator_value /denominator :.2f}")',
    mistake:
      'numerator = float(input())\ndenominator = float(input())\nif numerator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
    mistakeReason: "The denominator determines whether division is defined.",
    practice:
      'numerator = float(input())\ndenominator = float(input())\nif denominator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
    teaching:
      'numerator = float(input())\ndenominator = float(input())\nif denominator == 0:\n    print("Cannot divide")\nelse:\n    print(f"{numerator / denominator:.2f}")',
  },
  {
    levelId: 40,
    key: "decisions/shipping",
    reference:
      'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal >= 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
    alternative:
      'destination_value =input ()\nsubtotal =float (input ())\nif destination_value =="local":\n    delivery =5 \nelse :\n    delivery =12 \nif subtotal >=100 :\n    delivery =0 \nprint (f"Delivery: {delivery :.2f}")\nprint (f"Total: {subtotal +delivery :.2f}")',
    mistake:
      'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal > 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
    mistakeReason: "Exactly one hundred qualifies for free delivery.",
    practice:
      'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal >= 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
    teaching:
      'destination = input()\nsubtotal = float(input())\nif destination == "local":\n    delivery = 5\nelse:\n    delivery = 12\nif subtotal >= 100:\n    delivery = 0\nprint(f"Delivery: {delivery:.2f}")\nprint(f"Total: {subtotal + delivery:.2f}")',
  },
];
