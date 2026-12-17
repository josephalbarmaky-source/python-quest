export default [
  {
    levelId: 25,
    key: "comparisons/equality",
    reference: 'code = input()\nprint(code == "open")\nprint(code != "open")',
    alternative:
      'code_value =input ()\nprint (code_value =="open")\nprint (code_value !="open")',
    mistake: 'code = input()\nprint(code == "open")\nprint(code == "open")',
    mistakeReason:
      "The second question is inequality, not another equality check.",
    practice: 'code = input()\nprint(code == "open")\nprint(code != "open")',
    teaching: 'code = input()\nprint(code == "open")\nprint(code != "open")',
  },
  {
    levelId: 26,
    key: "comparisons/threshold",
    reference: "score = int(input())\nprint(score >= 60)\nprint(score > 60)",
    alternative:
      "score_value =int (input ())\nprint (score_value >=60 )\nprint (score_value >60 )",
    mistake: "score = int(input())\nprint(score > 60)\nprint(score > 60)",
    mistakeReason: "The first threshold includes exactly sixty.",
    practice: "score = int(input())\nprint(score >= 60)\nprint(score > 60)",
    teaching: "score = int(input())\nprint(score >= 60)\nprint(score > 60)",
  },
  {
    levelId: 27,
    key: "comparisons/range",
    reference:
      "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(inside)",
    alternative:
      "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(str(inside))",
    mistake:
      "temperature = int(input())\ninside = temperature > 10 and temperature < 30\nprint(inside)",
    mistakeReason:
      "The bounds are inclusive, so 10 and 30 must also be accepted.",
    practice:
      "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(inside)",
    teaching:
      "temperature = int(input())\ninside = temperature >= 10 and temperature <= 30\nprint(inside)",
  },
  {
    levelId: 28,
    key: "comparisons/either",
    reference:
      'role = input()\nallowed = role == "guide" or role == "helper"\nprint(allowed)',
    alternative:
      'role = input()\nallowed = role == "guide" or role == "helper"\nprint(str(allowed))',
    mistake:
      'role = input()\nallowed = role == "guide" and role == "helper"\nprint(allowed)',
    mistakeReason: "A single role cannot equal two different strings at once.",
    practice:
      'role = input()\nallowed = role == "guide" or role == "helper"\nprint(allowed)',
    teaching:
      'role = input()\nallowed = role == "guide" or role == "helper"\nprint(allowed)',
  },
  {
    levelId: 29,
    key: "comparisons/negation",
    reference:
      "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(not available)",
    alternative:
      "stock_value =int (input ())\navailable =stock_value >0 \nprint (available )\nprint (not available )",
    mistake:
      "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(available)",
    mistakeReason: "The second result must reverse the first.",
    practice:
      "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(not available)",
    teaching:
      "stock = int(input())\navailable = stock > 0\nprint(available)\nprint(not available)",
  },
  {
    levelId: 30,
    key: "comparisons/compound",
    reference:
      'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(allowed)',
    alternative:
      'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(str(allowed))',
    mistake:
      'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") and role == "guide"\nprint(allowed)',
    mistakeReason:
      "The guide role is an alternative route, not another mandatory condition.",
    practice:
      'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(allowed)',
    teaching:
      'age = int(input())\npass_code = input()\nrole = input()\nallowed = (age >= 18 and pass_code == "yes") or role == "guide"\nprint(allowed)',
  },
  {
    levelId: 31,
    key: "comparisons/readiness",
    reference:
      'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel >= 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
    alternative:
      'fuel_value =int (input ())\npermit =input ()\nclosed =input ()\nready =fuel_value >=20 and permit =="yes"and closed !="yes"\nprint ("Ready:",ready )',
    mistake:
      'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel > 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
    mistakeReason: "Exactly twenty units meets the minimum.",
    practice:
      'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel >= 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
    teaching:
      'fuel = int(input())\npermit = input()\nclosed = input()\nready = fuel >= 20 and permit == "yes" and closed != "yes"\nprint("Ready:", ready)',
  },
];
