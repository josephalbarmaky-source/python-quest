export default [
  {
    levelId: 103,
    key: "safe-input/conversion-error",
    reference:
      'text = input()\ntry:\n    number = int(text)\n    print("Number:", number)\nexcept ValueError:\n    print("Invalid integer")',
    alternative:
      'text_value =input ()\ntry :\n    number =int (text_value )\n    print ("Number:",number )\nexcept ValueError :\n    print ("Invalid integer")',
    mistake:
      'text = input()\ntry:\n    number = float(text)\n    print("Number:", number)\nexcept ValueError:\n    print("Invalid integer")',
    mistakeReason: "A decimal string must not be accepted as an integer.",
    practice:
      'text = input()\ntry:\n    number = int(text)\n    print("Number:", number)\nexcept ValueError:\n    print("Invalid integer")',
    teaching:
      'text = input()\ntry:\n    number = int(text)\n    print("Number:", number)\nexcept ValueError:\n    print("Invalid integer")',
  },
  {
    levelId: 104,
    key: "safe-input/zero-error",
    reference:
      'a = float(input())\nb = float(input())\ntry:\n    result = a / b\n    print(f"{result:.2f}")\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    alternative:
      'a_value =float (input ())\nb =float (input ())\ntry :\n    result =a_value /b \n    print (f"{result :.2f}")\nexcept ZeroDivisionError :\n    print ("Cannot divide")',
    mistake:
      'a = float(input())\nb = float(input())\ntry:\n    result = b / a\n    print(f"{result:.2f}")\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    mistakeReason: "The input order defines the numerator and denominator.",
    practice:
      'a = float(input())\nb = float(input())\ntry:\n    result = a / b\n    print(f"{result:.2f}")\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    teaching:
      'a = float(input())\nb = float(input())\ntry:\n    result = a / b\n    print(f"{result:.2f}")\nexcept ZeroDivisionError:\n    print("Cannot divide")',
  },
  {
    levelId: 105,
    key: "safe-input/fallback",
    reference:
      'def safe_count(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\ntext = input()\nprint("Count:", safe_count(text))',
    alternative:
      'def safe_count (text_value ):\n    try :\n        return int (text_value )\n    except ValueError :\n        return 0 \ntext_value =input ()\nprint ("Count:",safe_count (text_value ))',
    mistake:
      'def safe_count(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 1\ntext = input()\nprint("Count:", safe_count(text))',
    mistakeReason: "The documented fallback is zero.",
    practice:
      'def safe_count(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\ntext = input()\nprint("Count:", safe_count(text))',
    teaching:
      'def safe_count(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\ntext = input()\nprint("Count:", safe_count(text))',
  },
  {
    levelId: 106,
    key: "safe-input/retry-type",
    reference:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        valid = True\n    except ValueError:\n        print("Try again")\nprint("Accepted:", number)',
    alternative:
      'valid_value =False \nwhile not valid_value :\n    text =input ()\n    try :\n        number =int (text )\n        valid_value =True \n    except ValueError :\n        print ("Try again")\nprint ("Accepted:",number )',
    mistake:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        valid = True\n    except ValueError:\n        print("Accepted")\nprint("Accepted:", number)',
    mistakeReason: "Rejected attempts must receive the retry message.",
    practice:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        valid = True\n    except ValueError:\n        print("Try again")\nprint("Accepted:", number)',
    teaching:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        valid = True\n    except ValueError:\n        print("Try again")\nprint("Accepted:", number)',
  },
  {
    levelId: 107,
    key: "safe-input/retry-range",
    reference:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        if number >= 1 and number <= 5:\n            valid = True\n        else:\n            print("Out of range")\n    except ValueError:\n        print("Use an integer")\nprint("Accepted:", number)',
    alternative:
      'valid_value =False \nwhile not valid_value :\n    text =input ()\n    try :\n        number =int (text )\n        if number >=1 and number <=5 :\n            valid_value =True \n        else :\n            print ("Out of range")\n    except ValueError :\n        print ("Use an integer")\nprint ("Accepted:",number )',
    mistake:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        if number >= 1 and number < 5:\n            valid = True\n        else:\n            print("Out of range")\n    except ValueError:\n        print("Use an integer")\nprint("Accepted:", number)',
    mistakeReason: "The accepted range includes five.",
    practice:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        if number >= 1 and number <= 5:\n            valid = True\n        else:\n            print("Out of range")\n    except ValueError:\n        print("Use an integer")\nprint("Accepted:", number)',
    teaching:
      'valid = False\nwhile not valid:\n    text = input()\n    try:\n        number = int(text)\n        if number >= 1 and number <= 5:\n            valid = True\n        else:\n            print("Out of range")\n    except ValueError:\n        print("Use an integer")\nprint("Accepted:", number)',
  },
  {
    levelId: 108,
    key: "safe-input/parse-pair",
    reference:
      'def parse_number(text):\n    try:\n        return (True, float(text))\n    except ValueError:\n        return (False, 0)\nvalid, value = parse_number(input())\nif valid:\n    print(f"Value: {value:.1f}")\nelse:\n    print("Invalid")',
    alternative:
      'def parse_number (text ):\n    try :\n        return (True ,float (text ))\n    except ValueError :\n        return (False ,0 )\nvalid_value ,value =parse_number (input ())\nif valid_value :\n    print (f"Value: {value :.1f}")\nelse :\n    print ("Invalid")',
    mistake:
      'def parse_number(text):\n    try:\n        return (True, float(text))\n    except ValueError:\n        return (False, 0)\nvalid, value = parse_number(input())\nif value:\n    print(f"Value: {value:.1f}")\nelse:\n    print("Invalid")',
    mistakeReason:
      "Zero is a valid number even though its truth value is false.",
    practice:
      'def parse_number(text):\n    try:\n        return (True, float(text))\n    except ValueError:\n        return (False, 0)\nvalid, value = parse_number(input())\nif valid:\n    print(f"Value: {value:.1f}")\nelse:\n    print("Invalid")',
    teaching:
      'def parse_number(text):\n    try:\n        return (True, float(text))\n    except ValueError:\n        return (False, 0)\nvalid, value = parse_number(input())\nif valid:\n    print(f"Value: {value:.1f}")\nelse:\n    print("Invalid")',
  },
  {
    levelId: 109,
    key: "safe-input/skip-bad",
    reference:
      'fields = input().split(",")\ntotal = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        rejected += 1\nprint("Total:", total)\nprint("Rejected:", rejected)',
    alternative:
      'fields_value =input ().split (",")\ntotal =0 \nrejected =0 \nfor field in fields_value :\n    try :\n        total +=int (field )\n    except ValueError :\n        rejected +=1 \nprint ("Total:",total )\nprint ("Rejected:",rejected )',
    mistake:
      'fields = input().split(",")\ntotal = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        rejected = 1\nprint("Total:", total)\nprint("Rejected:", rejected)',
    mistakeReason: "Every rejected field must be counted.",
    practice:
      'fields = input().split(",")\ntotal = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        rejected += 1\nprint("Total:", total)\nprint("Rejected:", rejected)',
    teaching:
      'fields = input().split(",")\ntotal = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += int(field)\n    except ValueError:\n        rejected += 1\nprint("Total:", total)\nprint("Rejected:", rejected)',
  },
  {
    levelId: 110,
    key: "safe-input/safe-summary",
    reference:
      'fields = input().split(",")\ntotal = 0\naccepted = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += float(field)\n        accepted += 1\n    except ValueError:\n        rejected += 1\nprint("Accepted:", accepted)\nprint("Rejected:", rejected)\nif accepted == 0:\n    print("No valid data")\nelse:\n    print(f"Average: {total / accepted:.2f}")',
    alternative:
      'fields_value =input ().split (",")\ntotal =0 \naccepted =0 \nrejected =0 \nfor field in fields_value :\n    try :\n        total +=float (field )\n        accepted +=1 \n    except ValueError :\n        rejected +=1 \nprint ("Accepted:",accepted )\nprint ("Rejected:",rejected )\nif accepted ==0 :\n    print ("No valid data")\nelse :\n    print (f"Average: {total /accepted :.2f}")',
    mistake:
      'fields = input().split(",")\ntotal = 0\naccepted = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += float(field)\n        accepted += 1\n    except ValueError:\n        rejected += 1\nprint("Accepted:", accepted)\nprint("Rejected:", rejected)\nif accepted == 0:\n    print("No valid data")\nelse:\n    print(f"Average: {total / len(fields):.2f}")',
    mistakeReason: "Rejected fields do not belong in the average denominator.",
    practice:
      'fields = input().split(",")\ntotal = 0\naccepted = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += float(field)\n        accepted += 1\n    except ValueError:\n        rejected += 1\nprint("Accepted:", accepted)\nprint("Rejected:", rejected)\nif accepted == 0:\n    print("No valid data")\nelse:\n    print(f"Average: {total / accepted:.2f}")',
    teaching:
      'fields = input().split(",")\ntotal = 0\naccepted = 0\nrejected = 0\nfor field in fields:\n    try:\n        total += float(field)\n        accepted += 1\n    except ValueError:\n        rejected += 1\nprint("Accepted:", accepted)\nprint("Rejected:", rejected)\nif accepted == 0:\n    print("No valid data")\nelse:\n    print(f"Average: {total / accepted:.2f}")',
  },
];
