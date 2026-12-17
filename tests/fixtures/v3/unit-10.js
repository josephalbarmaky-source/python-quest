export default [
  {
    levelId: 67,
    key: "text/case",
    reference:
      "text = input()\nprint(text.upper())\nprint(text.lower())\nprint(text)",
    alternative:
      "text = input()\nprint(text.upper())\nprint(text.lower())\nprint(str(text))",
    mistake:
      "text = input()\nprint(text.upper())\nprint(text.upper())\nprint(text)",
    mistakeReason: "The second output specifically asks for lowercase.",
    practice:
      "text = input()\nprint(text.upper())\nprint(text.lower())\nprint(text)",
    teaching:
      "text = input()\nprint(text.upper())\nprint(text.lower())\nprint(text)",
  },
  {
    levelId: 68,
    key: "text/trim",
    reference:
      "text = input()\nclean = text.strip()\nprint(clean)\nprint(len(clean))",
    alternative:
      "text_value =input ()\nclean =text_value .strip ()\nprint (clean )\nprint (len (clean ))",
    mistake: "text = input()\nclean = text\nprint(clean)\nprint(len(clean))",
    mistakeReason:
      "Untrimmed edge spaces change both the display and the length.",
    practice:
      "text = input()\nclean = text.strip()\nprint(clean)\nprint(len(clean))",
    teaching:
      "text = input()\nclean = text.strip()\nprint(clean)\nprint(len(clean))",
  },
  {
    levelId: 69,
    key: "text/normalise",
    reference:
      'response = input()\nclean = response.strip().lower()\nif clean == "yes":\n    print("confirmed")\nelse:\n    print("not confirmed")',
    alternative:
      'response_value =input ()\nclean =response_value .strip ().lower ()\nif clean =="yes":\n    print ("confirmed")\nelse :\n    print ("not confirmed")',
    mistake:
      'response = input()\nclean = response.strip()\nif clean == "yes":\n    print("confirmed")\nelse:\n    print("not confirmed")',
    mistakeReason: "Cleaning spaces alone does not handle uppercase responses.",
    practice:
      'response = input()\nclean = response.strip().lower()\nif clean == "yes":\n    print("confirmed")\nelse:\n    print("not confirmed")',
    teaching:
      'response = input()\nclean = response.strip().lower()\nif clean == "yes":\n    print("confirmed")\nelse:\n    print("not confirmed")',
  },
  {
    levelId: 70,
    key: "text/split",
    reference:
      'line = input()\nitems = line.split(",")\nprint(items)\nprint(items[1])',
    alternative:
      'line_value =input ()\nitems =line_value .split (",")\nprint (items )\nprint (items [1 ])',
    mistake:
      'line = input()\nitems = line.split(",")\nprint(items)\nprint(items[0])',
    mistakeReason: "The second field has index one.",
    practice:
      'line = input()\nitems = line.split(",")\nprint(items)\nprint(items[1])',
    teaching:
      'line = input()\nitems = line.split(",")\nprint(items)\nprint(items[1])',
  },
  {
    levelId: 71,
    key: "text/text-index",
    reference:
      "word = input()\nprint(word[0])\nprint(word[len(word) - 1])\nprint(len(word))",
    alternative:
      "word_value =input ()\nprint (word_value [0 ])\nprint (word_value [len (word_value )-1 ])\nprint (len (word_value ))",
    mistake: "word = input()\nprint(word[0])\nprint(word[0])\nprint(len(word))",
    mistakeReason: "The second result must use the final position.",
    practice:
      "word = input()\nprint(word[0])\nprint(word[len(word) - 1])\nprint(len(word))",
    teaching:
      "word = input()\nprint(word[0])\nprint(word[len(word) - 1])\nprint(len(word))",
  },
  {
    levelId: 72,
    key: "text/count-text",
    reference:
      'line = input()\ntarget = input()\nwords = line.split(" ")\ncount = 0\nfor word in words:\n    if word == target:\n        count += 1\nprint("Count:", count)',
    alternative:
      'line_value =input ()\ntarget =input ()\nwords =line_value .split (" ")\ncount =0 \nfor word in words :\n    if word ==target :\n        count +=1 \nprint ("Count:",count )',
    mistake:
      'line = input()\ntarget = input()\nwords = line.split(" ")\ncount = 0\nfor word in words:\n    if word == target:\n        count = 1\nprint("Count:", count)',
    mistakeReason: "There may be more than one matching word.",
    practice:
      'line = input()\ntarget = input()\nwords = line.split(" ")\ncount = 0\nfor word in words:\n    if word == target:\n        count += 1\nprint("Count:", count)',
    teaching:
      'line = input()\ntarget = input()\nwords = line.split(" ")\ncount = 0\nfor word in words:\n    if word == target:\n        count += 1\nprint("Count:", count)',
  },
  {
    levelId: 73,
    key: "text/build-message",
    reference:
      'words = ["gate", "river", "camp"]\nmessage = ""\nfor word in words:\n    if message != "":\n        message = message + " -> "\n    message = message + word\nprint(message)',
    alternative:
      'words = ["gate", "river", "camp"]\nmessage = ""\nfor word in words:\n    if message != "":\n        message = message + " -> "\n    message = message + word\nprint(str(message))',
    mistake:
      'words = ["gate", "river", "camp"]\nmessage = ""\nfor word in words:\n    if message == "":\n        message = message + " -> "\n    message = message + word\nprint(message)',
    mistakeReason:
      "The separator belongs after a previous item, not before the first one.",
    practice:
      'words = ["home", "hill", "tent"]\nmessage = ""\nfor word in words:\n    if message != "":\n        message = message + " -> "\n    message = message + word\nprint(message)',
    teaching:
      'words = ["home", "hill", "lake"]\nmessage = ""\nfor word in words:\n    if message != "":\n        message = message + " -> "\n    message = message + word\nprint(message)',
  },
  {
    levelId: 74,
    key: "text/clean-roster",
    reference:
      'line = input()\nparts = line.split(",")\nnames = []\nfor part in parts:\n    names.append(part.strip().lower())\nprint(names)\nprint("Names:", len(names))',
    alternative:
      'line_value =input ()\nparts =line_value .split (",")\nnames =[]\nfor part in parts :\n    names .append (part .strip ().lower ())\nprint (names )\nprint ("Names:",len (names ))',
    mistake:
      'line = input()\nparts = line.split(",")\nnames = []\nfor part in parts:\n    names.append(part.lower())\nprint(names)\nprint("Names:", len(names))',
    mistakeReason: "Each field needs trimming as well as case normalisation.",
    practice:
      'line = input()\nparts = line.split(",")\nnames = []\nfor part in parts:\n    names.append(part.strip().lower())\nprint(names)\nprint("Names:", len(names))',
    teaching:
      'line = input()\nparts = line.split(",")\nnames = []\nfor part in parts:\n    names.append(part.strip().lower())\nprint(names)\nprint("Names:", len(names))',
  },
];
