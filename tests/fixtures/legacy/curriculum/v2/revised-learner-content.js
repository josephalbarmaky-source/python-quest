// Generated from docs/curriculum/python-quest-revised-beginner-curriculum.md.
// Run npm run generate:curriculum after updating that source.

// prettier-ignore
export const revisedLearnerContent = Object.freeze([
  {
    "id": 1,
    "title": "Show Your First Text",
    "objective": "Tell Python to show one short piece of text on the screen.",
    "lesson": {
      "what": "Think of `print()` as a small megaphone: it makes one value visible on the screen. Put the value you want to show inside the parentheses.\n\nExact text is called a \"string\" in Python. Wrap a string in matching quote marks, like `\"this\"`, so Python knows where the text starts and ends.",
      "symbols": [
        {
          "code": "print",
          "meaning": "The instruction that tells Python to show a result."
        },
        {
          "code": "(",
          "meaning": "Starts the space where you put what you want to show."
        },
        {
          "code": "\"text\"",
          "meaning": "Matching quotes that hold the text."
        },
        {
          "code": ")",
          "meaning": "Closes the `print` instruction."
        }
      ],
      "example": {
        "code": "print(\"Trail ready\")",
        "stdout": "Trail ready",
        "stderr": "",
        "explanation": "Python shows the exact text between the matching quotes, without showing the quotes themselves."
      },
      "why": "Showing a result lets you see exactly what your code asked Python to do. This is how your program talks to you."
    },
    "challenge": {
      "brief": "Use `print()` to show exactly `Hello, Python!` on one line.",
      "successCriteria": [
        "Use `print()`.",
        "Put `Hello, Python!` between matching quotes.",
        "Show no extra text."
      ],
      "starter": "print(\"change me\")",
      "hints": [
        "Keep `print` and the parentheses exactly as they are.",
        "Put the sentence inside matching quotes.",
        "Change the text to read exactly: `print(\"Hello, Python!\")`"
      ],
      "success": "Signal received. Your first Python message is live!"
    }
  },
  {
    "id": 2,
    "title": "Read a Small Script",
    "objective": "Read code from top to bottom and add a note for a human to read.",
    "lesson": {
      "what": "Python reads and runs normal instructions from top to bottom, one line at a time. \n\nHowever, if a line starts with the `#` symbol, Python ignores it completely. This is called a \"comment\" or a note. It is meant only for humans to read.",
      "symbols": [
        {
          "code": "#",
          "meaning": "Starts a note that Python will skip."
        },
        {
          "code": "new line",
          "meaning": "Pressing Enter moves Python to the next instruction."
        }
      ],
      "example": {
        "code": "# Get ready\nprint(\"Pack boots\")",
        "stdout": "Pack boots",
        "stderr": "",
        "explanation": "Python skips the note, then moves to the next line and runs it."
      },
      "why": "Notes make a small script easier for you and others to understand later, without affecting how the program runs."
    },
    "challenge": {
      "brief": "Write a note on the first line, then print `Ready` on the line below it.",
      "successCriteria": [
        "Put a note starting with `#` on its own line.",
        "Print exactly `Ready` on the next line."
      ],
      "starter": "# Add your note above the next line.\nprint(\"change me\")",
      "hints": [
        "Make sure your note starts with `#`.",
        "Keep `print()` on its own line below the note.",
        "Change the text inside the quotes to `\"Ready\"`."
      ],
      "success": "You can now read code in the order Python follows it."
    }
  },
  {
    "id": 3,
    "title": "Print a Number",
    "objective": "Show a number without turning it into text.",
    "lesson": {
      "what": "A number can go directly inside `print()` without quotes. If you put quotes around a number (like `\"7\"`), Python treats it as text, not a math number.",
      "symbols": [
        {
          "code": "7",
          "meaning": "A number value."
        },
        {
          "code": "no quotes",
          "meaning": "Keeps the value as a math number instead of text."
        }
      ],
      "example": {
        "code": "print(7)",
        "stdout": "7",
        "stderr": "",
        "explanation": "The number is printed directly, without any quotes."
      },
      "why": "Numbers must be treated as numbers so you can use them for calculations in later missions."
    },
    "challenge": {
      "brief": "Use `print()` to show the number `12` without quotes.",
      "successCriteria": [
        "Use `print()`.",
        "Put `12` inside the parentheses.",
        "Do not use quotes around `12`."
      ],
      "starter": "print(0)",
      "hints": [
        "Replace `0` with `12`.",
        "Remember, numbers do not need quotes.",
        "Try `print(12)`."
      ],
      "success": "Number found. Python can now work with a value you can calculate."
    }
  },
  {
    "id": 4,
    "title": "Add and Subtract",
    "objective": "Let Python calculate math using plus and minus.",
    "lesson": {
      "what": "You can use `+` to add numbers and `-` to subtract one number from another. Python works out the math problem *before* `print()` shows the final result.",
      "symbols": [
        {
          "code": "+",
          "meaning": "Adds two values together."
        },
        {
          "code": "-",
          "meaning": "Subtracts the value on the right."
        }
      ],
      "example": {
        "code": "print(9 - 4 + 2)",
        "stdout": "7",
        "stderr": "",
        "explanation": "Python calculates the math problem first (9 - 4 is 5, plus 2 is 7), then shows the final result."
      },
      "why": "Python is a powerful calculator. Having the computer do the math saves you from working out every total by hand."
    },
    "challenge": {
      "brief": "Use `+` and `-` in one `print()` instruction to calculate and show `10`.",
      "successCriteria": [
        "Use both `+` and `-` inside the parentheses.",
        "Let Python calculate `10`.",
        "Show exactly `10`."
      ],
      "starter": "print(0 + 0 - 0)",
      "hints": [
        "Start with a number larger than 10.",
        "Subtract a small amount, then add another amount.",
        "For example, `12 - 3 + 1` makes `10`."
      ],
      "success": "Your first calculation is on the trail map."
    }
  },
  {
    "id": 5,
    "title": "Multiply and Group",
    "objective": "Multiply, divide, and use parentheses to make the calculation order clear.",
    "lesson": {
      "what": "In Python, `*` multiplies and `/` divides. \n\nPython normally multiplies and divides *before* adding or subtracting. If you want addition to happen first, put parentheses `( )` around that part of the math problem.",
      "symbols": [
        {
          "code": "*",
          "meaning": "Multiplies values."
        },
        {
          "code": "/",
          "meaning": "Divides one value by another."
        },
        {
          "code": "( )",
          "meaning": "Groups the part Python should work out first."
        }
      ],
      "example": {
        "code": "print((8 + 4) / 2)",
        "stdout": "6.0",
        "stderr": "",
        "explanation": "Because of the inner parentheses, Python adds 8 + 4 first, then divides by 2."
      },
      "why": "Grouping makes longer calculations behave exactly how you want them to."
    },
    "challenge": {
      "brief": "Use multiplication and grouping inside `print()` to calculate and show exactly `18`.",
      "successCriteria": [
        "Use `*` to multiply.",
        "Use inner parentheses `( )` to group a part of the math.",
        "Let Python calculate `18`."
      ],
      "starter": "print((0 + 0) * 0)",
      "hints": [
        "Think of two numbers that multiply to make 18 (like 6 times 3).",
        "Use parentheses to add two smaller numbers together to make the 6.",
        "For example, `print((4 + 2) * 3)` makes `18`."
      ],
      "success": "Your calculation tools are ready for camp work."
    }
  },
  {
    "id": 6,
    "title": "Checkpoint: Camp Supply Sign",
    "objective": "Make a clear camp sign using the skills you have learned.",
    "lesson": {
      "what": "This checkpoint combines small tools you already practiced: printing text, printing calculations, and making notes. There are no new ideas here.",
      "symbols": [
        {
          "code": "#",
          "meaning": "Starts a note that Python skips when it runs your program."
        },
        {
          "code": "print()",
          "meaning": "Shows a value or message on the screen."
        },
        {
          "code": "+`, `-`, `*`, `/",
          "meaning": "Add, subtract, multiply, or divide numbers inside a calculation."
        }
      ],
      "example": {
        "code": "# Camp sign\nprint(\"Water: 12\")\nprint((3 + 1) * 2)",
        "stdout": "Water: 12\n8",
        "stderr": "",
        "explanation": "A note and two print lines make a readable sign."
      },
      "why": "Combining familiar pieces is how a program becomes useful."
    },
    "challenge": {
      "brief": "Make a two-line Camp Supplies sign. First show `Camp Supplies`. On the next line, let Python calculate and show `14` using `+`, `-`, or `*`.",
      "successCriteria": [
        "Print exact text `Camp Supplies` on the first line.",
        "Use a math calculation for `14` on the second line.",
        "Keep your sign to exactly two printed lines."
      ],
      "starter": "# Write your camp supply sign below.",
      "hints": [
        "Start with one `print()` line for the title (remember quotes for text!).",
        "On the next line, use another `print()` for a math problem, not just `print(14)`.",
        "Try `7 * 2` inside the second `print()`."
      ],
      "success": "First Signal badge earned. Your camp sign is ready."
    }
  },
  {
    "id": 7,
    "title": "Name and Update a Value",
    "objective": "Store a value, use it, then update the same name.",
    "lesson": {
      "what": "Think of a variable as a labeled box. `=` puts a value in the box. Using `=` with the same label later replaces what is inside.",
      "symbols": [
        {
          "code": "direction",
          "meaning": "The name you choose for the variable."
        },
        {
          "code": "=",
          "meaning": "Stores the value on the right under the name on the left."
        }
      ],
      "example": {
        "code": "camp = \"Pine\"\nprint(camp)\ncamp = \"River\"\nprint(camp)",
        "stdout": "Pine\nRiver",
        "stderr": "",
        "explanation": "The second assignment replaces the first stored camp before the second print."
      },
      "why": "Names let a program remember a value and update it when something changes."
    },
    "challenge": {
      "brief": "Store and print `\"north\"`, update `direction` to `\"south\"`, then print it again.",
      "successCriteria": [
        "Store `\"north\"` in `direction` and print the variable.",
        "Update `direction` to `\"south\"`.",
        "Print `direction` again so `south` appears second."
      ],
      "starter": "direction = \"north\"\nprint(direction)\n# Change direction, then print it again.",
      "hints": [
        "Add `direction = \"south\"` after the first print.",
        "Use the same variable name on both print lines.",
        "Your output needs `north`, then `south`."
      ],
      "success": "You can name a value and update it when the trail changes."
    }
  },
  {
    "id": 8,
    "title": "Inspect and Convert Values",
    "objective": "Use `type()` to inspect a value and `str()` to make text from it.",
    "lesson": {
      "what": "Every value has a kind. `type(value)` shows that kind. `str(value)` makes a text version without changing the original value.",
      "symbols": [
        {
          "code": "type(value)",
          "meaning": "Shows what kind of value it is."
        },
        {
          "code": "str(value)",
          "meaning": "Makes a text version of a value."
        }
      ],
      "example": {
        "code": "distance = 5\nprint(type(distance))\ntext_distance = str(distance)\nprint(text_distance)",
        "stdout": "<class 'int'>\n5",
        "stderr": "",
        "explanation": "type() reports an integer, and str() makes a text copy for the second line."
      },
      "why": "A value's kind tells you what it can do, and a text version can fit into labels and messages."
    },
    "challenge": {
      "brief": "Show the kind of `score`, convert it to text, then print that text.",
      "successCriteria": [
        "Use `type(score)` in the first print.",
        "Use `str(score)` when storing `text_score`.",
        "Print `text_score` on the second line."
      ],
      "starter": "score = 7\nprint(type(score))\ntext_score = score\nprint(text_score)",
      "hints": [
        "Keep `score` as the number `7`.",
        "Wrap `score` with `str(...)`.",
        "Only the `text_score` assignment needs changing."
      ],
      "success": "You can inspect a value and make a text copy."
    }
  },
  {
    "id": 9,
    "title": "Place One Value in Text",
    "objective": "Use an f-string to insert a stored value directly inside a sentence.",
    "lesson": {
      "what": "An f-string lets you place a saved value inside a message. Start the quoted text with `f`, then put the variable's name inside curly braces `{ }` where its value should appear.\n\nThe full name is \"formatted string,\" but Python programmers usually say \"f-string.\"",
      "symbols": [
        {
          "code": "f",
          "meaning": "Turns the quoted text into an f-string."
        },
        {
          "code": "\" \"",
          "meaning": "The surrounding quotes hold the message."
        },
        {
          "code": "{",
          "meaning": "Starts a place to insert a value."
        },
        {
          "code": "}",
          "meaning": "Ends that place."
        },
        {
          "code": "{name}",
          "meaning": "The stored variable inside the braces."
        }
      ],
      "example": {
        "code": "name = \"Ari\"\nprint(\"Guide: name\")\nprint(f\"Guide: {name}\")",
        "stdout": "Guide: name\nGuide: Ari",
        "stderr": "",
        "explanation": "Without the `f`, the word `name` is just ordinary text. With `f` and `{ }`, Python inserts the stored value `\"Ari\"`."
      },
      "why": "A message can stay easy to read while its values change automatically."
    },
    "challenge": {
      "brief": "Store `\"Mira\"` in `name` and print `Guide: Mira` with one f-string.",
      "successCriteria": [
        "Put `f` right before the opening quote.",
        "Use quotes around the message.",
        "Put `{` and `}` around `name` inside the text.",
        "Print exactly `Guide: Mira`."
      ],
      "starter": "name = \"Mira\"\nprint(\"Guide: name\")",
      "hints": [
        "Add `f` right before the first quote: `f\"Guide...`",
        "Replace the word `name` with `{name}`.",
        "Your print should look like: `print(f\"Guide: {name}\")`."
      ],
      "success": "Your message now uses its stored value smoothly."
    }
  },
  {
    "id": 10,
    "title": "Change Letter Case",
    "objective": "Make uppercase and lowercase versions of stored text.",
    "lesson": {
      "what": "`.upper()` makes a new all-capitals version of text. `.lower()` makes a new lowercase version. The original text stays unchanged.",
      "symbols": [
        {
          "code": "text.upper()",
          "meaning": "Makes an uppercase copy."
        },
        {
          "code": "text.lower()",
          "meaning": "Makes a lowercase copy."
        }
      ],
      "example": {
        "code": "label = \"River Camp\"\nprint(label.upper())\nprint(label.lower())",
        "stdout": "RIVER CAMP\nriver camp",
        "stderr": "",
        "explanation": "Each text method makes a differently cased copy of the same stored label."
      },
      "why": "Consistent letter case helps clean labels, compare replies, or make a short signal stand out."
    },
    "challenge": {
      "brief": "Print `TRAIL READY`, then `trail ready`, from the stored `signal`.",
      "successCriteria": [
        "Call `signal.upper()` for the first print.",
        "Call `signal.lower()` for the second print.",
        "Keep the original mixed-case signal stored once."
      ],
      "starter": "signal = \"Trail Ready\"\nprint(signal)\nprint(signal)",
      "hints": [
        "A text method goes after the name and a dot.",
        "`upper` and `lower` use empty parentheses.",
        "Change only what is inside each `print()`."
      ],
      "success": "You can make consistent uppercase and lowercase text."
    }
  },
  {
    "id": 11,
    "title": "Ask for Text",
    "objective": "Ask a human for text and store their reply.",
    "lesson": {
      "what": "The `input()` instruction pauses your program and waits for a person to type something and press Enter. It then gives your program the exact text they typed. You can store that reply in a variable.",
      "symbols": [
        {
          "code": "input()",
          "meaning": "Pauses and asks for typed text."
        },
        {
          "code": "name =",
          "meaning": "Stores the typed reply into the variable `name`."
        }
      ],
      "example": {
        "code": "trail = input(\"Which trail should we take? \")\nprint(f\"Route: {trail}\")",
        "stdout": "Route: east",
        "stderr": "",
        "explanation": "With the sample answer \"east\", input() stores that text in trail and the f-string places it after \"Route:\"."
      },
      "why": "Input lets one program respond differently depending on who is using it."
    },
    "challenge": {
      "brief": "Use `input()` to ask for a name, then print `Hello, ` followed by whatever name they typed.",
      "successCriteria": [
        "Use `input()` once.",
        "Store the reply in a variable called `name`.",
        "Use `name` in an f-string greeting."
      ],
      "starter": "name = input()\nprint(\"change me\")",
      "hints": [
        "Keep `name = input()`.",
        "Put `name` inside curly braces in your f-string.",
        "The message should be `print(f\"Hello, {name}\")`."
      ],
      "success": "Your program can now greet a real person."
    }
  },
  {
    "id": 12,
    "title": "Checkpoint: Welcome Card",
    "objective": "Ask for a name using input and make a formatted welcome card.",
    "lesson": {
      "what": "This checkpoint combines variables, f-strings, and `input()` that you have already practiced.",
      "symbols": [
        {
          "code": "input()",
          "meaning": "Pauses the program and gives back the text a person types."
        },
        {
          "code": "=",
          "meaning": "Stores the value on the right under the name on the left."
        },
        {
          "code": "f\"text {variable}\"",
          "meaning": "The `f` lets braces insert a stored value into a message."
        }
      ],
      "example": {
        "code": "visitor = input(\"Who is visiting? \")\njob = \"guide\"\ncamp = \"River\"\nprint(f\"{visitor} is the {job} at {camp}\")",
        "stdout": "Ari is the guide at River",
        "stderr": "",
        "explanation": "The reply and two stored labels are placed into a different welcome message."
      },
      "why": "A program feels personal and useful when it takes user input and formats it nicely."
    },
    "challenge": {
      "brief": "Ask for a name. Store `\"navigator\"` in `role` and `\"Pine\"` in `camp`. Print `NAME is the navigator at Pine` with one f-string (where NAME is the typed input).",
      "successCriteria": [
        "Read one name with `input()`.",
        "Store the `role` and `camp` variables.",
        "Use one f-string with all three variables inside curly braces."
      ],
      "starter": "name = input()\nrole = \"navigator\"\ncamp = \"Pine\"\nprint(\"change me\")",
      "hints": [
        "Do not type `\"Mira\"` into your final message, because the user might type a different name!",
        "Use `{name}`, `{role}`, and `{camp}` in your f-string.",
        "Keep the plain words `is the` and `at` inside the quotes."
      ],
      "success": "Message Maker badge earned. Your welcome card is ready to accept any visitor."
    }
  },
  {
    "id": 13,
    "title": "Turn Text into a Number",
    "objective": "Convert text into a math number before using it.",
    "lesson": {
      "what": "`input()` always gives you text (a string), even if a person types digits like \"7\". Python cannot do math on text. \n\nThe `int()` instruction (short for integer) turns whole-number text into a real math number Python can use.",
      "symbols": [
        {
          "code": "int()",
          "meaning": "Converts text into a whole number."
        },
        {
          "code": "input()",
          "meaning": "Reads the typed text."
        },
        {
          "code": "int(input())",
          "meaning": "Reads text and immediately turns it into a number."
        }
      ],
      "example": {
        "code": "steps = int(input())\nprint(steps + 1)",
        "stdout": "8",
        "stderr": "",
        "explanation": "Typing `7` starts as text, but `int()` turns it into the number 7, allowing Python to add 1."
      },
      "why": "A number must be a real math number before you can compare it or calculate with it."
    },
    "challenge": {
      "brief": "Read a typed number of trail tokens, convert it to an integer, and print that number plus 1.",
      "successCriteria": [
        "Read one reply with `input()`.",
        "Wrap `input()` inside `int(...)`.",
        "Print `tokens + 1`."
      ],
      "starter": "tokens = int(input())\nprint(tokens)",
      "hints": [
        "Keep `input()` inside `int(...)`.",
        "Store the result in the `tokens` variable.",
        "Change the print line to add 1: `print(tokens + 1)`."
      ],
      "success": "Your typed number is ready for trail math."
    }
  },
  {
    "id": 14,
    "title": "Ask Whether Values Match",
    "objective": "Use `==` to ask Python if two values are exactly the same.",
    "lesson": {
      "what": "A single equals sign `=` stores a value. \nTwo equals signs `==` ask a question: \"Are these two things the same?\" \n\nPython answers `True` when both values match exactly, and `False` when they do not.",
      "symbols": [
        {
          "code": "==",
          "meaning": "Asks whether values match."
        },
        {
          "code": "True",
          "meaning": "Python's answer when they do match."
        },
        {
          "code": "False",
          "meaning": "Python's answer when they do not match."
        }
      ],
      "example": {
        "code": "color = input(\"Which flag color? \")\nprint(color == \"blue\")",
        "stdout": "False",
        "stderr": "",
        "explanation": "With the sample answer \"green\", the stored text does not equal \"blue\", so Python answers False."
      },
      "why": "Programs need to ask simple yes-or-no questions before they can make decisions."
    },
    "challenge": {
      "brief": "Read a trail word and print whether it exactly matches the word `\"map\"`.",
      "successCriteria": [
        "Read one word using `input()`.",
        "Use `==` (not `=`) to ask the matching question.",
        "Print the result of `word == \"map\"`."
      ],
      "starter": "word = input()\nprint(word)",
      "hints": [
        "Remember, `=` stores a value; `==` asks a question.",
        "Keep `\"map\"` in quotes.",
        "Put `word == \"map\"` directly inside `print()`."
      ],
      "success": "You can now ask Python a matching question."
    }
  },
  {
    "id": 15,
    "title": "Combine Comparisons",
    "objective": "Use `and` and `or` to combine small yes-or-no comparisons.",
    "lesson": {
      "what": "`and` is `True` only when both questions are `True`. `or` is `True` when either question is `True`.",
      "symbols": [
        {
          "code": "and",
          "meaning": "Requires both questions to be `True`."
        },
        {
          "code": "or",
          "meaning": "Requires at least one question to be `True`."
        },
        {
          "code": ">=",
          "meaning": "Checks whether a number reaches a boundary."
        }
      ],
      "example": {
        "code": "score = 8\nchecked_in = \"yes\"\nprint(score >= 5 and checked_in == \"yes\")\nprint(score < 5 or checked_in != \"yes\")",
        "stdout": "True\nFalse",
        "stderr": "",
        "explanation": "and needs both checks; or needs at least one. Here only the first combined question succeeds."
      },
      "why": "Real decisions often depend on more than one small check, such as an age and a pass."
    },
    "challenge": {
      "brief": "Read an age and a pass reply. Print the allowed check with `and`, then the blocked check with `or`.",
      "successCriteria": [
        "Print `age >= 18 and pass_word == \"yes\"` first.",
        "Print `age < 18 or pass_word != \"yes\"` second.",
        "Use both `and` and `or`."
      ],
      "starter": "age = int(input(\"How old are you? \"))\npass_word = input(\"Do you have a pass? \")\nprint(age >= 18)\nprint(age < 18)",
      "hints": [
        "Add the pass question after `and` on the first print line.",
        "Use `!= \"yes\"` after `or` on the second line.",
        "Keep each combined question inside `print()`."
      ],
      "success": "You can combine checks without losing their meaning."
    }
  },
  {
    "id": 16,
    "title": "Choose Between Two Paths",
    "objective": "Use `if` and `else` to make Python choose between two different messages.",
    "lesson": {
      "what": "Think of `if` and `else` as a fork in the trail. Python asks the `if` question and follows one path when the answer is `True`; otherwise, it follows the `else` path.\n\nEach path starts after a colon `:`. Indent the lines inside that path by 4 spaces so Python knows which instructions belong together.",
      "symbols": [
        {
          "code": "if",
          "meaning": "Starts the path that runs when the question is `True`."
        },
        {
          "code": "else",
          "meaning": "Starts the path that runs when the question is `False`."
        },
        {
          "code": ":",
          "meaning": "Starts an indented block."
        },
        {
          "code": "indent",
          "meaning": "Blank spaces at the start of a line that group code together."
        }
      ],
      "example": {
        "code": "ready = input()\nif ready == \"yes\":\n    print(\"Go\")\nelse:\n    print(\"Wait\")",
        "stdout": "Go",
        "stderr": "",
        "explanation": "Typing `yes` makes the `if` question `True`, so it runs the first indented line."
      },
      "why": "A decision lets the exact same program respond properly to different replies."
    },
    "challenge": {
      "brief": "Read an answer. If the answer is exactly `\"yes\"`, print `\"Open\"`. For any other answer, print `\"Closed\"`.",
      "successCriteria": [
        "Use `if answer == \"yes\":`.",
        "Indent `print(\"Open\")` below the `if`.",
        "Use `else:` to catch other replies.",
        "Indent `print(\"Closed\")` below the `else`."
      ],
      "starter": "answer = input()\n# Add an if / else decision here.",
      "hints": [
        "The `if` line must end with a colon `:`.",
        "Use 4 spaces to indent the `print()` lines.",
        "`else:` has its own colon and does not need a question."
      ],
      "success": "Two paths are now under your control."
    }
  },
  {
    "id": 17,
    "title": "Choose Among Three Paths",
    "objective": "Use `elif` to add a middle decision path.",
    "lesson": {
      "what": "`elif` stands for \"else if\". It goes between `if` and `else`. Python checks `elif` only if the first `if` question was `False`. If the `elif` question is `True`, it runs its indented block.",
      "symbols": [
        {
          "code": "elif",
          "meaning": "Adds a middle question to check."
        },
        {
          "code": "if",
          "meaning": "Checks the first path."
        },
        {
          "code": "else",
          "meaning": "Catches anything that didn't match `if` or `elif`."
        }
      ],
      "example": {
        "code": "temperature = int(input(\"What is the temperature? \"))\nif temperature < 10:\n    print(\"cold\")\nelif temperature < 20:\n    print(\"mild\")\nelse:\n    print(\"warm\")",
        "stdout": "mild",
        "stderr": "",
        "explanation": "With the sample answer 15, the first question is False and the middle question is True."
      },
      "why": "Several clear branches are easier to read than a messy web of separate decisions."
    },
    "challenge": {
      "brief": "Read a score. Print `\"low\"` if the score is below 5, `\"middle\"` if it is below 10, and `\"high\"` for anything else.",
      "successCriteria": [
        "Use `if score < 5:`.",
        "Use `elif score < 10:`.",
        "Use `else:`.",
        "Print `low`, `middle`, or `high` indented in the correct branch."
      ],
      "starter": "score = int(input())\n# Add if, elif, and else branches.",
      "hints": [
        "Check the smallest boundary first (`< 5`).",
        "The `elif` word belongs at the exact same left edge as `if` and `else`.",
        "`else` needs a colon but no question."
      ],
      "success": "You can now route three different outcomes."
    }
  },
  {
    "id": 18,
    "title": "Checkpoint: Trail Gate",
    "objective": "Classify a visitor based on their age using a three-path decision.",
    "lesson": {
      "what": "This checkpoint combines `input()`, `int()`, comparisons, and an `if / elif / else` chain you have already practiced.",
      "symbols": [
        {
          "code": "int(input())",
          "meaning": "Reads typed text and turns it into a whole number."
        },
        {
          "code": "if`, `elif`, `else",
          "meaning": "Check the first choice, a middle choice, then the remaining choice."
        },
        {
          "code": ":` and indentation",
          "meaning": "The colon starts a branch; the indented lines belong to that branch."
        }
      ],
      "example": {
        "code": "visitor = input(\"Who is visiting? \")\nsupplies = int(input(\"How many supplies? \"))\nif supplies < 2:\n    print(f\"{visitor}: light pack\")\nelif supplies < 5:\n    print(f\"{visitor}: day pack\")\nelse:\n    print(f\"{visitor}: expedition pack\")",
        "stdout": "Noa: day pack",
        "stderr": "",
        "explanation": "With sample answers Noa and 3, the middle boundary selects the day-pack message."
      },
      "why": "A complete decision program turns simple data into a useful result."
    },
    "challenge": {
      "brief": "Read a name, then an age. Print `NAME: apprentice` below 13, `NAME: scout` from 13 through 17, and `NAME: explorer` for 18 and older. (Replace NAME with the typed name).",
      "successCriteria": [
        "Read `name` and `age` in that exact order.",
        "Use `age < 13` and `age < 18` as the two boundaries.",
        "Use one f-string in each branch (e.g., `f\"{name}: role\"`)."
      ],
      "starter": "name = input()\nage = int(input())\n# Classify this visitor with if / elif / else.",
      "hints": [
        "The youngest group is checked first with `if age < 13:`.",
        "A 13-year-old is a scout, so check `elif age < 18:` for the middle path.",
        "Use `print(f\"{name}: scout\")` inside the middle path."
      ],
      "success": "Path Chooser badge earned. The trail gate knows every visitor."
    }
  },
  {
    "id": 19,
    "title": "Update a Number in Place",
    "objective": "Use a shortcut to add a value to an existing variable.",
    "lesson": {
      "what": "`+=` is a shortcut. It adds the number on the right to the value already stored in the variable on the left, updating it instantly. `energy += 2` is the same as writing `energy = energy + 2`.",
      "symbols": [
        {
          "code": "+=",
          "meaning": "Adds to the existing value and updates the variable."
        }
      ],
      "example": {
        "code": "distance = 4\ndistance += 3\nprint(distance)",
        "stdout": "7",
        "stderr": "",
        "explanation": "The shortcut adds 3 to the stored distance of 4 and saves the new value 7."
      },
      "why": "Updating scores, counters, and totals is so common in programming that `+=` saves you time and keeps code clean."
    },
    "challenge": {
      "brief": "Start `energy` at `3`, add `2` to it using `+=`, then print it.",
      "successCriteria": [
        "Use `energy += 2`.",
        "Produce exactly: `5`."
      ],
      "starter": "energy = 3\n# Add 2 to energy here.\n\nprint(energy)",
      "hints": [
        "Do not type `energy = 5`.",
        "Use the shortcut: `energy += 2`.",
        "The `print(energy)` is already there."
      ],
      "success": "Update complete. Your trail toolkit has grown."
    }
  },
  {
    "id": 20,
    "title": "Repeat While Something Is True",
    "objective": "Count down from 3 to 1 using a `while` loop.",
    "lesson": {
      "what": "A `while` loop means \"keep doing this while the answer is yes.\" Python checks its True/False question before each turn and stops when the answer becomes `False`.\n\nThe indented lines are the work that repeats. At least one of them usually changes the value in the question so the loop can eventually stop.",
      "symbols": [
        {
          "code": "while",
          "meaning": "Starts the loop and asks the question."
        },
        {
          "code": "count -= 1",
          "meaning": "Subtracts 1 from the count so the loop doesn't run forever."
        }
      ],
      "example": {
        "code": "count = 2\nwhile count > 0:\n    print(count)\n    count -= 1",
        "stdout": "2\n1",
        "stderr": "",
        "explanation": "Each loop prints the current value and subtracts 1, so the question eventually becomes False."
      },
      "why": "Loops let a computer do a repetitive task hundreds or thousands of times without you typing hundreds of lines of code."
    },
    "challenge": {
      "brief": "Count down from 3 to 1 using a `while` loop.",
      "successCriteria": [
        "Use `while count > 0:`.",
        "Indent `print(count)` and `count -= 1` exactly 4 spaces below the `while`.",
        "Produce exactly `3`, `2`, `1` on separate lines."
      ],
      "starter": "count = 3\n# Print and reduce count while it is positive.",
      "hints": [
        "Start with `while count > 0:`.",
        "Don't forget the colon `:`.",
        "Be sure to subtract 1 inside the loop using `count -= 1`, otherwise the loop will never stop!"
      ],
      "success": "You have mastered repeating instructions with a condition."
    }
  },
  {
    "id": 21,
    "title": "Visit a Number Sequence",
    "objective": "Use a `for` loop and `range()` to print a sequence of numbers.",
    "lesson": {
      "what": "Think of a `for` loop as visiting each marker on a short trail. It runs the indented code once for every value in a sequence.\n\n`range(stop)` makes a number sequence that starts at `0` and stops before the boundary. For example, `range(3)` produces `0`, `1`, and `2`; the stopping boundary `3` is not included.\n\nOn each visit, Python stores the current number in the name after `for`. The indented lines can use that number.",
      "symbols": [
        {
          "code": "for number in",
          "meaning": "Starts the loop, placing the current value into the `number` variable."
        },
        {
          "code": "range(3)",
          "meaning": "Generates the sequence: `0`, `1`, `2`."
        }
      ],
      "example": {
        "code": "for step in range(2):\n    print(f\"Step {step}\")",
        "stdout": "Step 0\nStep 1",
        "stderr": "",
        "explanation": "`range(2)` supplies `0` and then `1`. On each visit, the current number is\nstored in `step`, so the f-string can show which visit is running."
      },
      "why": "`for` loops are the safest and most common way to run code a specific number of times."
    },
    "challenge": {
      "brief": "Write a `for` loop using `range(3)` to print `0`, `1`, and `2`.",
      "successCriteria": [
        "Use `for number in range(3):`.",
        "Indent `print(number)`.",
        "Produce exactly `0`, `1`, `2` on separate lines."
      ],
      "starter": "for number in range(3):\n    print(number + 1)",
      "hints": [
        "Write `for number in range(3):`.",
        "Don't forget the colon at the end.",
        "Indent the line `print(number)` underneath it."
      ],
      "success": "Sequence complete. You can now loop a set number of times."
    }
  },
  {
    "id": 22,
    "title": "Choose Where a Range Starts and Stops",
    "objective": "Choose both the first number and the stopping boundary for a `range()`.",
    "lesson": {
      "what": "With `range(start, stop)`, you choose the first trail marker as well as the boundary where Python stops.\n\nThe first value is where counting starts. The second value is the stopping boundary, and that boundary is not included. For example, `range(1, 5)` produces `1`, `2`, `3`, and `4`.\n\nWith only one value, Python still starts at `0`: `range(3)` produces `0`, `1`, and `2`.",
      "symbols": [
        {
          "code": "range(start, stop)",
          "meaning": "Counts from `start` up to, but not including, `stop`."
        },
        {
          "code": "start",
          "meaning": "The first number the loop receives."
        },
        {
          "code": "stop",
          "meaning": "The boundary where the sequence ends; this number is excluded."
        }
      ],
      "example": {
        "code": "for campsite in range(4, 7):\n    print(f\"Camp {campsite}\")",
        "stdout": "Camp 4\nCamp 5\nCamp 6",
        "stderr": "",
        "explanation": "The first campsite is `4`. The loop also receives `5` and `6`, then stops\nbefore the boundary `7`."
      },
      "why": "Choosing a start lets a loop count meaningful labels such\nas mile markers instead of always beginning at zero."
    },
    "challenge": {
      "brief": "Use a `for` loop and `range(2, 6)` to print the trail markers `2`, `3`, `4`,\nand `5`, one per line.",
      "successCriteria": [
        "Use `range(2, 6)` with exactly two values.",
        "Print the loop variable on each visit.",
        "Produce exactly `2`, `3`, `4`, and `5` on separate lines.",
        "Do not print the stopping boundary `6`."
      ],
      "starter": "for marker in range(2, 6):\n    print(marker + 1)",
      "hints": [
        "The first value, `2`, is the first marker. The second value, `6`, is not",
        "Keep `for marker in range(2, 6):` and indent `print(marker)` below it.",
        "Your output should end at `5`, one before the stop boundary."
      ],
      "success": "You can now choose where a number sequence begins and ends."
    }
  },
  {
    "id": 23,
    "title": "Keep a Running Total",
    "objective": "Add a sequence of numbers into a single `total` variable, then print the total.",
    "lesson": {
      "what": "A running total starts before a loop, usually at `0`, and collects each new value with `+=`. Programmers call this kind of collecting variable an \"accumulator.\"",
      "symbols": [
        {
          "code": "total = 0",
          "meaning": "Sets up the empty accumulator outside the loop."
        },
        {
          "code": "total += number",
          "meaning": "Adds the current loop number to the running total."
        }
      ],
      "example": {
        "code": "distance = 0\nfor leg in range(2, 5):\n    distance += leg\nprint(distance)",
        "stdout": "9",
        "stderr": "",
        "explanation": "The loop visits `2`, `3`, and `4`, and `distance` gathers them into `9`.\nNotice that `print(distance)` is not indented, so it runs once after the loop\nhas finished."
      },
      "why": "This pattern is how computers sum up scores, prices, or distances from a long list of data."
    },
    "challenge": {
      "brief": "Add the numbers 1 through 4 into `total`, then print `total`.",
      "successCriteria": [
        "Use a `for` loop with `range(1, 5)`.",
        "Put `total += number` inside the loop (indented).",
        "Produce exactly: `10`."
      ],
      "starter": "total = 0\n# Add each number from 1 through 4.\n\nprint(total)",
      "hints": [
        "Write `for number in range(1, 5):`.",
        "Indent `total += number` under the `for` loop.",
        "Leave the final `print(total)` exactly where it is (unindented)."
      ],
      "success": "Running Total complete. You can now accumulate values."
    }
  },
  {
    "id": 24,
    "title": "Checkpoint: Expedition Counter",
    "objective": "Count down from 4 using `while`, then use a `for` loop to add the numbers 1 through 4 into a total.",
    "lesson": {
      "what": "This checkpoint combines a countdown `while` loop with an accumulator `for` loop in the same program.",
      "symbols": [
        {
          "code": "while`, `-=",
          "meaning": "Repeat while the condition is true, then subtract so the countdown can finish."
        },
        {
          "code": "for`, `range()`, `+=",
          "meaning": "Visit each number from `range()` and add it into the running total."
        }
      ],
      "example": {
        "code": "start = 3\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start + 1):\n    total += number\n\nprint(f\"Total: {total}\")",
        "stdout": "3\n2\n1\nTotal: 6",
        "stderr": "",
        "explanation": "The countdown and total use 3, so this model has a different result from the checkpoint mission."
      },
      "why": "Real programs often do multiple loop tasks in sequence to process data."
    },
    "challenge": {
      "brief": "Count down from 4 to 1, then calculate and print `Total: 10` by adding 1 through 4.",
      "successCriteria": [
        "Use a `while` loop to print and reduce `count`.",
        "Use a `for` loop to accumulate `total`.",
        "Keep `start` unchanged so the second loop can use `start + 1`.",
        "Produce exactly the 5 lines of output shown in the example."
      ],
      "starter": "start = 4\ncount = start\ntotal = 0\n# 1. Write the while loop to count down from 4 to 1.\n\n# 2. Write the for loop to accumulate the total from 1 to 4.\n\nprint(f\"Total: {total}\")",
      "hints": [
        "Copy the `while count > 0:` loop structure from Level 20.",
        "Copy the `for number in range(1, start + 1):` structure to add `number` to `total`.",
        "Ensure your loops are lined up cleanly on the left margin, and only the code inside them is indented."
      ],
      "success": "Expedition Counter complete. Your loops are working perfectly together."
    }
  },
  {
    "id": 25,
    "title": "Make a List",
    "objective": "Create a list of text items in a specific order, then print the whole list.",
    "lesson": {
      "what": "Think of a list as a backpack that keeps several items together in one order. In Python, place the items between square brackets `[ ]` and separate them with commas.",
      "symbols": [
        {
          "code": "[` and `]",
          "meaning": "Square brackets create the list."
        },
        {
          "code": ",",
          "meaning": "Commas separate the items."
        }
      ],
      "example": {
        "code": "landmarks = [\"bridge\", \"cave\"]\nprint(landmarks)",
        "stdout": "['bridge', 'cave']",
        "stderr": "",
        "explanation": "The brackets hold two ordered text items in one list."
      },
      "why": "Lists allow you to group related data together, like a backpack holding many supplies, rather than making 100 separate variables."
    },
    "challenge": {
      "brief": "Make a list called `supplies` holding exactly `\"rope\"`, `\"water\"`, and `\"map\"` in that order, then print it.",
      "successCriteria": [
        "Put each quoted word between `[` and `]`.",
        "Separate them with commas.",
        "Produce exactly: `['rope', 'water', 'map']`."
      ],
      "starter": "supplies = []\nprint(supplies)",
      "hints": [
        "Make sure every word has its own quotes: `\"rope\"`.",
        "Put commas between the words.",
        "Type it exactly like this: `[\"rope\", \"water\", \"map\"]`."
      ],
      "success": "Make a List complete. Your backpack is organized."
    }
  },
  {
    "id": 26,
    "title": "Count List Items",
    "objective": "Ask Python how many items are currently in a list.",
    "lesson": {
      "what": "The `len()` instruction (short for length) counts exactly how many items a list holds.",
      "symbols": [
        {
          "code": "len(list_name)",
          "meaning": "Reports the number of items in the list."
        }
      ],
      "example": {
        "code": "camps = [\"Pine\", \"River\"]\nprint(len(camps))",
        "stdout": "2",
        "stderr": "",
        "explanation": "There are two items between the brackets, so len() returns 2."
      },
      "why": "You often don't know exactly how long a list is (especially if a user adds things to it), so `len()` lets the program adapt dynamically."
    },
    "challenge": {
      "brief": "Make a three-item `tools` list and print its length.",
      "successCriteria": [
        "Put the `tools` list inside `len()`.",
        "Put `len()` inside `print()`.",
        "Produce exactly: `3`."
      ],
      "starter": "tools = [\"map\", \"lamp\", \"rope\"]\nprint(0)",
      "hints": [
        "Replace `0` with `len(tools)`.",
        "It should look like nesting dolls: `print(len(tools))`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Count List Items complete. You can measure your inventory."
    }
  },
  {
    "id": 27,
    "title": "Pick an Item by Position",
    "objective": "Print exactly one specific item from a list using its position.",
    "lesson": {
      "what": "Imagine that every list item sits in a numbered slot. Put a slot number in square brackets after the list name to pick that item; this number is called an \"index.\"\n\nPython starts indexes at `0`, so the *first* item is `[0]`, the *second* item is `[1]`, and so on.",
      "symbols": [
        {
          "code": "[1]",
          "meaning": "Accesses the item at index 1 (the second item)."
        }
      ],
      "example": {
        "code": "signals = [\"red\", \"amber\", \"green\"]\nprint(signals[2])",
        "stdout": "green",
        "stderr": "",
        "explanation": "Index 2 selects the third item because list positions begin at 0."
      },
      "why": "You often need to extract a specific piece of data from a list without looking at the whole thing."
    },
    "challenge": {
      "brief": "Print the *second* route direction from the `route` list.",
      "successCriteria": [
        "Use `route[1]` to get the second item.",
        "Produce exactly: `east`."
      ],
      "starter": "route = [\"north\", \"east\", \"south\"]\nprint(route[0])",
      "hints": [
        "The starter code prints `route[0]`, which is \"north\".",
        "Change the `0` to a `1` to get \"east\".",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Pick an Item complete. You know how to find exact coordinates."
    }
  },
  {
    "id": 28,
    "title": "Change and Add List Items",
    "objective": "Replace one list item by position, then add another item at the end.",
    "lesson": {
      "what": "Assigning to `list[index]` replaces the item at that position. `.append(value)` adds a new item at the end.",
      "symbols": [
        {
          "code": "list[index] = value",
          "meaning": "Replaces the item at one position."
        },
        {
          "code": ".append()",
          "meaning": "Adds a new item at the end."
        }
      ],
      "example": {
        "code": "tools = [\"lamp\", \"rope\"]\ntools[1] = \"map\"\ntools.append(\"compass\")\nprint(tools)",
        "stdout": "['lamp', 'map', 'compass']",
        "stderr": "",
        "explanation": "Index 1 replaces \"rope\", then append() places \"compass\" at the end."
      },
      "why": "A list can correct an existing item and grow as new information arrives."
    },
    "challenge": {
      "brief": "Replace `\"rope\"` with `\"map\"`, append `\"snacks\"`, then print the completed list.",
      "successCriteria": [
        "Use `supplies[0] = \"map\"`.",
        "Call `supplies.append(\"snacks\")`.",
        "Produce exactly: `['map', 'water', 'snacks']`."
      ],
      "starter": "supplies = [\"rope\", \"water\"]\n# Replace rope, then append snacks.\nprint(supplies)",
      "hints": [
        "The first item uses index `0`.",
        "Replace it before calling `supplies.append(\"snacks\")`.",
        "Let the existing `print(supplies)` show the finished list."
      ],
      "success": "You can correct a list item and grow the inventory."
    }
  },
  {
    "id": 29,
    "title": "Visit Every List Item",
    "objective": "Print every item in a list on its own line using a `for` loop.",
    "lesson": {
      "what": "A `for` loop is perfectly designed to work with lists. If you type `for item in list:`, the loop will automatically run once for every single item in the list, in order.",
      "symbols": [
        {
          "code": "for item in list:",
          "meaning": "Pulls out each item one by one."
        }
      ],
      "example": {
        "code": "camps = [\"Pine\", \"River\"]\nfor camp in camps:\n    print(camp)",
        "stdout": "Pine\nRiver",
        "stderr": "",
        "explanation": "The loop stores one camp in camp on each visit and prints it."
      },
      "why": "This is the most common way to process large amounts of data in Python."
    },
    "challenge": {
      "brief": "Print every supply on its own line with a `for` loop.",
      "successCriteria": [
        "Use `for item in supplies:`.",
        "Indent `print(item)`.",
        "Produce exactly `rope`, `water`, and `map` on separate lines."
      ],
      "starter": "supplies = [\"rope\", \"water\", \"map\"]\n# Visit each item.",
      "hints": [
        "Create a loop: `for item in supplies:`.",
        "Put `print(item)` indented below it.",
        "Notice it prints `item`, not `supplies`."
      ],
      "success": "Visit Every List Item complete. You can process whole collections of data."
    }
  },
  {
    "id": 30,
    "title": "Checkpoint: Supply Manifest",
    "objective": "Append an item, print the list length, and then loop through every item.",
    "lesson": {
      "what": "This checkpoint combines making, extending, counting, and visiting a list.",
      "symbols": [
        {
          "code": ".append()",
          "meaning": "Adds one new item to the end of a list."
        },
        {
          "code": "len()",
          "meaning": "Counts how many items are in a list."
        },
        {
          "code": "for item in list:",
          "meaning": "Visits one item at a time and stores that current item in `item`."
        }
      ],
      "example": {
        "code": "tools = [\"lamp\"]\ntools.append(\"compass\")\nprint(len(tools))\nfor tool in tools:\n    print(tool)",
        "stdout": "2\nlamp\ncompass",
        "stderr": "",
        "explanation": "This model appends, counts, and visits a different two-item manifest."
      },
      "why": "This combines all list operations into a single useful program."
    },
    "challenge": {
      "brief": "Append `\"map\"` to `supplies`, print the total number of items, then print every supply individually.",
      "successCriteria": [
        "Append `\"map\"` before you call `len(supplies)`.",
        "Produce exactly the 4 lines of output shown in the example."
      ],
      "starter": "supplies = [\"rope\", \"water\"]\n# Add map, print the count, then list each supply.",
      "hints": [
        "Use `supplies.append(\"map\")` first.",
        "Next, use `print(len(supplies))` to print the number `3`.",
        "Finally, build a `for item in supplies:` loop."
      ],
      "success": "Supply Manifest complete. You have mastered lists."
    }
  },
  {
    "id": 31,
    "title": "Label Values in a Dictionary",
    "objective": "Create a structure that pairs labels (keys) with values.",
    "lesson": {
      "what": "Think of a dictionary as a labeled information card: each label points to one value. Python calls each label a \"key.\"\n\nCreate a dictionary with curly braces `{ }`. Inside, join each key to its value with a colon, like `\"key\": \"value\"`, and separate pairs with commas.",
      "symbols": [
        {
          "code": "{ }",
          "meaning": "Curly braces create a dictionary."
        },
        {
          "code": ":",
          "meaning": "Links the key on the left to the value on the right."
        }
      ],
      "example": {
        "code": "camp = {\"name\": \"River\", \"spaces\": 4}\nprint(camp)",
        "stdout": "{'name': 'River', 'spaces': 4}",
        "stderr": "",
        "explanation": "The keys \"name\" and \"spaces\" label two different kinds of values."
      },
      "why": "Dictionaries are perfect for storing real-world profiles (like a user's name, age, and role) where a label makes more sense than a number."
    },
    "challenge": {
      "brief": "Store `\"Mia\"` and `\"scout\"` under the `\"name\"` and `\"role\"` keys in the `explorer` dictionary, then print it.",
      "successCriteria": [
        "Write quoted key-value pairs inside the braces.",
        "Use a colon `:` between a key and its value.",
        "Use a comma `,` between pairs."
      ],
      "starter": "explorer = {}\nprint(explorer)",
      "hints": [
        "Put `\"name\": \"Mia\"` inside the curly braces.",
        "Add a comma, then put `\"role\": \"scout\"`.",
        "It should look exactly like the example."
      ],
      "success": "Label Values in a Dictionary complete. Your data now has clear labels."
    }
  },
  {
    "id": 32,
    "title": "Look Up a Dictionary Value",
    "objective": "Print one specific value from a dictionary using its key.",
    "lesson": {
      "what": "To read a value from a dictionary, put the quoted key inside square brackets `[ ]` right next to the dictionary's name.",
      "symbols": [
        {
          "code": "record[\"name\"]",
          "meaning": "Looks inside `record` and retrieves the value attached to `\"name\"`."
        }
      ],
      "example": {
        "code": "camp = {\"name\": \"River\", \"spaces\": 4}\nprint(camp[\"spaces\"])",
        "stdout": "4",
        "stderr": "",
        "explanation": "The quoted key \"spaces\" retrieves its matching value 4."
      },
      "why": "You can pull exactly the piece of information you need without looking at the whole dictionary."
    },
    "challenge": {
      "brief": "Print the value associated with the `\"name\"` key from the `record` dictionary.",
      "successCriteria": [
        "Put the quoted key `\"name\"` inside square brackets.",
        "Put that inside `print()`.",
        "Produce exactly: `Mia`."
      ],
      "starter": "record = {\"name\": \"Mia\", \"role\": \"scout\"}\nprint(record)",
      "hints": [
        "Change `print(record)` to `print(record[\"name\"])`.",
        "Make sure `\"name\"` has quotes!",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Look Up a Dictionary Value complete. You can extract exact details."
    }
  },
  {
    "id": 33,
    "title": "Change a Dictionary Value",
    "objective": "Update the value attached to an existing dictionary key.",
    "lesson": {
      "what": "Assigning a value using a dictionary key looks exactly like creating a normal variable, but you put the key in brackets. If the key exists, Python replaces the old value with the new one.",
      "symbols": [
        {
          "code": "record[key] = value",
          "meaning": "Replaces the value for that key."
        }
      ],
      "example": {
        "code": "camp = {\"status\": \"closed\"}\ncamp[\"status\"] = \"open\"\nprint(camp[\"status\"])",
        "stdout": "open",
        "stderr": "",
        "explanation": "Assigning through the \"status\" key replaces the earlier value."
      },
      "why": "You can update a user's profile or status easily as the program runs."
    },
    "challenge": {
      "brief": "Change `record`'s role from `\"scout\"` to `\"explorer\"`, then print it.",
      "successCriteria": [
        "Use `record[\"role\"] = \"explorer\"`.",
        "Produce exactly: `explorer`."
      ],
      "starter": "record = {\"role\": \"scout\"}\n# Update role below this line.\n\nprint(record[\"role\"])",
      "hints": [
        "On the blank line, assign a new value: `record[\"role\"] = \"explorer\"`.",
        "Keep the `print` line exactly as it is.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Change a Dictionary Value complete. You can rewrite records."
    }
  },
  {
    "id": 34,
    "title": "Visit Dictionary Keys",
    "objective": "Print every key in a dictionary using a `for` loop.",
    "lesson": {
      "what": "When you use a standard `for` loop directly on a dictionary, it automatically visits the dictionary's *keys* (the labels), not the values.",
      "symbols": [
        {
          "code": "for key in record:",
          "meaning": "Pulls out the labels (keys) one by one."
        }
      ],
      "example": {
        "code": "camp = {\"name\": \"River\", \"spaces\": 4}\nfor key in camp:\n    print(key)",
        "stdout": "name\nspaces",
        "stderr": "",
        "explanation": "A direct dictionary loop visits the two keys, not their values."
      },
      "why": "This is how you discover what labels exist inside a dictionary."
    },
    "challenge": {
      "brief": "Print each key in `record` with a `for` loop.",
      "successCriteria": [
        "Use `for key in record:`.",
        "Indent `print(key)`.",
        "Produce exactly `name` and `role` on separate lines."
      ],
      "starter": "record = {\"name\": \"Mia\", \"role\": \"scout\"}\n# Visit the keys.",
      "hints": [
        "Start the loop: `for key in record:`.",
        "Print the `key` variable on the next line.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Visit Dictionary Keys complete. You know how to read the labels."
    }
  },
  {
    "id": 35,
    "title": "Visit Dictionary Key-Value Pairs",
    "objective": "Print both the key and the value together from a dictionary.",
    "lesson": {
      "what": "To loop through both the labels and their contents, add `.items()` to the dictionary in your loop. This gives you *two* variables for the loop: one for the key, and one for the value.",
      "symbols": [
        {
          "code": ".items()",
          "meaning": "Extracts pairs of (key, value) from the dictionary."
        },
        {
          "code": "key, value",
          "meaning": "Two variables that catch the pair on each loop step."
        }
      ],
      "example": {
        "code": "camp = {\"name\": \"River\", \"spaces\": 4}\nfor key, value in camp.items():\n    print(f\"{key}: {value}\")",
        "stdout": "name: River\nspaces: 4",
        "stderr": "",
        "explanation": ".items() supplies a key and its matching value on each loop visit."
      },
      "why": "This is the best way to print or process everything inside a dictionary at once."
    },
    "challenge": {
      "brief": "Use `.items()` to print each record key and value.",
      "successCriteria": [
        "Write `for key, value in record.items():`.",
        "Use an f-string to format the output exactly as `key: value`."
      ],
      "starter": "record = {\"name\": \"Mia\", \"role\": \"scout\"}\n# Unpack key and value from record.items().",
      "hints": [
        "Copy the loop from the example: `for key, value in record.items():`.",
        "Print them using: `print(f\"{key}: {value}\")`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Visit Dictionary Key-Value Pairs complete. You can inspect all data."
    }
  },
  {
    "id": 36,
    "title": "Checkpoint: Explorer Record",
    "objective": "Build a record, update a value, and print every key-value pair.",
    "lesson": {
      "what": "This checkpoint tests building, updating, and visiting a labelled dictionary record.",
      "symbols": [
        {
          "code": "{ }",
          "meaning": "Makes a dictionary that stores labelled key-and-value pairs."
        },
        {
          "code": "dict[\"key\"] = new_value",
          "meaning": "Replaces the value stored under one dictionary key."
        },
        {
          "code": "dict.items()",
          "meaning": "Gives a loop each key and its matching value."
        }
      ],
      "example": {
        "code": "camp = {\"name\": \"River\", \"status\": \"closed\"}\ncamp[\"status\"] = \"open\"\nfor key, value in camp.items():\n    print(f\"{key}: {value}\")",
        "stdout": "name: River\nstatus: open",
        "stderr": "",
        "explanation": "This record uses different labels and values while demonstrating update-before-loop."
      },
      "why": "This prepares you for managing complex data."
    },
    "challenge": {
      "brief": "Build Mia's record, promote her role to `\"explorer\"`, and print every key-value pair.",
      "successCriteria": [
        "Change the `role` value *before* you run the `.items()` loop.",
        "Produce exactly `name: Mia` and `role: explorer`."
      ],
      "starter": "record = {\"name\": \"Mia\", \"role\": \"scout\"}\n# Update role, then loop and print the record.",
      "hints": [
        "Use `record[\"role\"] = \"explorer\"` to update.",
        "Use `for key, value in record.items():` to loop.",
        "Use `print(f\"{key}: {value}\")` to print."
      ],
      "success": "Explorer Record complete. You have mastered dictionaries."
    }
  },
  {
    "id": 37,
    "title": "Pack and Unpack a Tuple",
    "objective": "Create a fixed pair of numbers and separate them into two variables.",
    "lesson": {
      "what": "A tuple keeps values together when the group should stay fixed, like a pair of map coordinates. Write its values between parentheses `( )`, separated by commas.\n\nAfter a tuple is made, you cannot replace or append its items. You can \"unpack\" the tuple by giving each position its own variable in one line.",
      "symbols": [
        {
          "code": "(4, 9)",
          "meaning": "Creates a tuple."
        },
        {
          "code": "x, y =",
          "meaning": "Unpacks the tuple into `x` and `y`."
        }
      ],
      "example": {
        "code": "marker = (2, 7)\nrow, column = marker\nprint(f\"{row}, {column}\")",
        "stdout": "2, 7",
        "stderr": "",
        "explanation": "Unpacking sends the first tuple value to row and the second to column."
      },
      "why": "Tuples are used to group data that should never be separated or changed, like map coordinates (x, y)."
    },
    "challenge": {
      "brief": "Make `location = (4, 9)`, unpack it into `x` and `y`, then print them.",
      "successCriteria": [
        "Use `x, y = location`.",
        "Produce exactly: `4, 9`."
      ],
      "starter": "location = (4, 9)\n# Unpack location and print the two values.",
      "hints": [
        "Type `x, y = location` to split the tuple.",
        "Use an f-string to print: `print(f\"{x}, {y}\")`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Pack and Unpack a Tuple complete. Fixed coordinates acquired."
    }
  },
  {
    "id": 38,
    "title": "Keep Unique Values in a Set",
    "objective": "Use a set to automatically remove duplicate items.",
    "lesson": {
      "what": "A set keeps one copy of each value. Write its single items between curly braces `{ }`; unlike a dictionary, a set does not use key-value pairs.\n\nIf the same value appears more than once when you make a set, Python keeps it only once. Every item in the finished set is unique.",
      "symbols": [
        {
          "code": "{ }` with single items",
          "meaning": "Creates a set."
        }
      ],
      "example": {
        "code": "badges = {\"blue\", \"blue\", \"gold\"}\nprint(len(badges))",
        "stdout": "2",
        "stderr": "",
        "explanation": "The repeated \"blue\" is kept only once, leaving two unique values."
      },
      "why": "Sets make it easy to remove repeats or check whether a value has already appeared."
    },
    "challenge": {
      "brief": "Make a set with a repeated `\"river\"` tag and print its unique count.",
      "successCriteria": [
        "Put the `tags` set inside `len()`.",
        "Produce exactly: `2`."
      ],
      "starter": "tags = {\"river\", \"river\", \"forest\"}\nprint(0)",
      "hints": [
        "Replace `0` with `len(tags)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Unique Values complete. Duplicate data safely removed."
    }
  },
  {
    "id": 39,
    "title": "Ask Whether a Collection Contains a Value",
    "objective": "Check if a specific item exists inside a collection.",
    "lesson": {
      "what": "The `in` word asks Python a True/False question: \"Is this item inside this collection?\"",
      "symbols": [
        {
          "code": "in",
          "meaning": "Asks if the left item exists inside the right collection."
        }
      ],
      "example": {
        "code": "badges = {\"blue\", \"gold\"}\nprint(\"silver\" in badges)",
        "stdout": "False",
        "stderr": "",
        "explanation": "The set has no \"silver\" item, so the membership question is False."
      },
      "why": "It lets you check for an item instantly without having to write a `for` loop to search through the whole thing."
    },
    "challenge": {
      "brief": "Print whether the word `\"river\"` is in the `tags` set.",
      "successCriteria": [
        "Use `\"river\" in tags`.",
        "Produce exactly: `True`."
      ],
      "starter": "tags = {\"river\", \"forest\"}\nprint(False)",
      "hints": [
        "Change `False` to `\"river\" in tags`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Ask Whether a Collection Contains a Value complete."
    }
  },
  {
    "id": 40,
    "title": "Use Membership with Different Collections",
    "objective": "Use the `in` tool on both lists and dictionaries.",
    "lesson": {
      "what": "The `in` word works on lists, sets, tuples, and dictionaries. \n**Important:** When you use `in` on a dictionary, Python only searches the *keys* (labels), not the values!",
      "symbols": [
        {
          "code": "in",
          "meaning": "Checks lists for items, and checks dictionaries for keys."
        }
      ],
      "example": {
        "code": "camps = [\"Pine\", \"River\"]\nrecord = {\"guide\": \"Ari\"}\nprint(\"River\" in camps)\nprint(\"guide\" in record)",
        "stdout": "True\nTrue",
        "stderr": "",
        "explanation": "The list contains \"River\", and the dictionary contains the key \"guide\"."
      },
      "why": "`in` is a universal tool that works across almost all Python data shapes."
    },
    "challenge": {
      "brief": "Check for `\"east\"` in the `route` list and `\"camp\"` in the `record` dictionary.",
      "successCriteria": [
        "Write two print statements using `in`.",
        "Produce exactly: `True`, then `True` on the next line."
      ],
      "starter": "route = [\"north\", \"east\"]\nrecord = {\"camp\": \"Pine\"}\n# Print two membership checks below.",
      "hints": [
        "Type `print(\"east\" in route)`.",
        "Type `print(\"camp\" in record)` on the next line.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Use Membership complete. You can search any collection."
    }
  },
  {
    "id": 41,
    "title": "Choose a Collection for the Job",
    "objective": "Identify how a list, tuple, and set differ from one another.",
    "lesson": {
      "what": "Python has different collections for different jobs:\n- **List `[ ]`**: Ordered, can be changed, allows duplicates. Best for step-by-step sequences.\n- **Tuple `( )`**: Fixed, cannot be changed. Best for locked groupings like coordinates.\n- **Set `{ }`**: Unordered, no duplicates allowed. Best for checking if an item exists quickly.",
      "symbols": [],
      "example": {
        "code": "stops = [\"Pine\", \"River\"]\nmarker = (2, 7)\nbadges = {\"blue\", \"gold\"}\nprint(stops[1])\nprint(marker[0])\nprint(\"gold\" in badges)",
        "stdout": "River\n2\nTrue",
        "stderr": "",
        "explanation": "The list, tuple, and set each serve a different collection job."
      },
      "why": "Choosing the right shape for your data prevents bugs."
    },
    "challenge": {
      "brief": "Create the `route` list, `coordinates` tuple, and `tags` set exactly as shown, and print the requested checks.",
      "successCriteria": [
        "`route` uses brackets `[ ]`.",
        "`coordinates` uses parentheses `( )`.",
        "`tags` uses braces `{ }`.",
        "Output exactly matches the example."
      ],
      "starter": "# Create route, coordinates, and tags, then print the requested checks.",
      "hints": [
        "Copy the 6 lines of code from the example perfectly.",
        "Notice how different brackets behave.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Choose a Collection complete. You know which container to pack."
    }
  },
  {
    "id": 42,
    "title": "Checkpoint: Route Tags",
    "objective": "Unpack a tuple, check membership in a set, and count unique items.",
    "lesson": {
      "what": "This checkpoint combines tuples, sets, unpacking, `len()`, and `in`.",
      "symbols": [
        {
          "code": "x, y = ",
          "meaning": "Unpacks the first tuple value into `x` and the second into `y`."
        },
        {
          "code": "in",
          "meaning": "Asks whether a value is inside a collection, returning `True` or `False`."
        },
        {
          "code": "len()",
          "meaning": "Counts the values in the set after duplicates have been removed."
        }
      ],
      "example": {
        "code": "marker = (2, 7)\nbadges = {\"blue\", \"blue\", \"gold\"}\nrow, column = marker\nprint(f\"{row}, {column}\")\nprint(\"gold\" in badges)\nprint(len(badges))",
        "stdout": "2, 7\nTrue\n2",
        "stderr": "",
        "explanation": "This checkpoint model uses different coordinates and tags from the learner mission."
      },
      "why": "It proves you can mix and match different collections in a single program."
    },
    "challenge": {
      "brief": "Unpack the `coordinates`, confirm `\"river\"` is tagged, and print the number of unique tags.",
      "successCriteria": [
        "Unpack `coordinates` before making the f-string.",
        "Produce exactly the 3 lines of output shown in the example."
      ],
      "starter": "coordinates = (4, 9)\ntags = {\"river\", \"river\", \"forest\"}\n# Complete the route tag report below.",
      "hints": [
        "Extract `x` and `y` using unpacking.",
        "Print them using an f-string: `print(f\"{x}, {y}\")`.",
        "Print `\"river\" in tags`. Print `len(tags)`."
      ],
      "success": "Route Tags complete. You have mastered Python's core collections."
    }
  },
  {
    "id": 43,
    "title": "Define and Call a Function",
    "objective": "Create a custom reusable instruction (a function) and then trigger it.",
    "lesson": {
      "what": "Think of a function as a recipe you can save and use again. The indented instructions are the recipe steps, and the function name lets you find them later.\n\nDefine the function with `def`, its name, parentheses `()`, and a colon `:`. Defining it saves the steps without running them. To run them, \"call\" the function later by typing its name with parentheses, unindented.",
      "symbols": [
        {
          "code": "def",
          "meaning": "Defines the function."
        },
        {
          "code": "signal()",
          "meaning": "The name of your function."
        },
        {
          "code": ":` and indent",
          "meaning": "Groups the code that belongs to the function."
        }
      ],
      "example": {
        "code": "def beacon():\n    print(\"Found\")\n\nbeacon()",
        "stdout": "Found",
        "stderr": "",
        "explanation": "Python saves the beacon body, then the unindented call runs it."
      },
      "why": "Functions let you write code once and run it many times without copy-pasting."
    },
    "challenge": {
      "brief": "Define a function called `signal()` that prints `\"Ready\"`, then call it.",
      "successCriteria": [
        "A function body must be indented below `def`.",
        "The function call must *not* be indented.",
        "Produce exactly: `Ready`."
      ],
      "starter": "def signal():\n    # Print Ready here.\n\n# Call signal() below.",
      "hints": [
        "Replace the first note with an indented `print(\"Ready\")`.",
        "Replace the second note with an unindented `signal()`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Define and Call complete. You can create your own commands."
    }
  },
  {
    "id": 44,
    "title": "Receive a Value with a Parameter",
    "objective": "Give a function a variable inside its parentheses so it can accept data.",
    "lesson": {
      "what": "A \"parameter\" is a variable placed inside the parentheses of a `def`. It acts as a blank slot waiting to receive data when the function is called.",
      "symbols": [
        {
          "code": "(name)",
          "meaning": "A parameter slot waiting for data."
        }
      ],
      "example": {
        "code": "def announce(place):\n    print(f\"Next: {place}\")\n\nannounce(\"River\")",
        "stdout": "Next: River",
        "stderr": "",
        "explanation": "The argument \"River\" fills the place parameter for this call."
      },
      "why": "Parameters let a function do slightly different work each time it runs, rather than doing exactly the same thing."
    },
    "challenge": {
      "brief": "Define `greet(name)` and print a greeting using its parameter.",
      "successCriteria": [
        "Put `name` inside the parentheses in the `def` line.",
        "Put `name` in the f-string inside the function.",
        "Produce exactly: `Hello, Mia`."
      ],
      "starter": "def greet():\n    # Use name in a greeting.\n\ngreet(\"Mia\")",
      "hints": [
        "Change `def greet():` to `def greet(name):`.",
        "Indent `print(f\"Hello, {name}\")` below it.",
        "Leave `greet(\"Mia\")` exactly as is."
      ],
      "success": "Receive a Value complete. Your functions can now accept data."
    }
  },
  {
    "id": 45,
    "title": "Supply Arguments to a Function",
    "objective": "Pass multiple pieces of data into a function at the same time.",
    "lesson": {
      "what": "When calling a function, the actual data you put inside the parentheses are called \"arguments\". If a function has two parameters, you must provide two arguments, separated by a comma. They match up in order from left to right.",
      "symbols": [
        {
          "code": "(left, right)",
          "meaning": "Two parameters waiting for data."
        },
        {
          "code": "(3, 4)",
          "meaning": "Two arguments being passed in."
        }
      ],
      "example": {
        "code": "def add(left, right):\n    print(left + right)\n\nadd(2, 6)",
        "stdout": "8",
        "stderr": "",
        "explanation": "The two different arguments fill left and right in order and produce 8."
      },
      "why": "Functions can process multiple pieces of data at once to solve more complex problems."
    },
    "challenge": {
      "brief": "Finish the `add(left, right)` function call by giving it the numbers `3` and `4`.",
      "successCriteria": [
        "The first argument becomes `left` and the second becomes `right`.",
        "Produce exactly: `7`."
      ],
      "starter": "def add(left, right):\n    print(left + right)\n\n# Call add with two numbers.\nadd()",
      "hints": [
        "Change `add()` to `add(3, 4)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Supply Arguments complete. You can route data into your functions."
    }
  },
  {
    "id": 46,
    "title": "Return a Result",
    "objective": "Use `return` to send a calculation back out of a function instead of printing it.",
    "lesson": {
      "what": "Printing only shows text on a screen. If you want the rest of your program to *use* the result of a function's math, the function must `return` it. \n\nWhen a function hits the `return` word, it immediately exits and spits that value back out to the place that called it.",
      "symbols": [
        {
          "code": "return",
          "meaning": "Sends a value back to the caller and stops the function."
        }
      ],
      "example": {
        "code": "def square(number):\n    return number * number\n\nprint(square(3))",
        "stdout": "9",
        "stderr": "",
        "explanation": "square(3) returns 9 to the surrounding print() call."
      },
      "why": "`return` is the backbone of programming. It lets functions act like calculation machines that feed answers back into your code."
    },
    "challenge": {
      "brief": "Write the code inside `double()` to return twice the given number.",
      "successCriteria": [
        "Use `return`, not `print`, inside the function.",
        "Produce exactly: `8`."
      ],
      "starter": "def double(number):\n    # Return number * 2.\n\nprint(double(4))",
      "hints": [
        "Replace the note with `return number * 2`.",
        "Make sure it is indented!",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Return a Result complete. Your functions can hand back answers."
    }
  },
  {
    "id": 47,
    "title": "Provide a Default Argument",
    "objective": "Give a parameter a backup value to use if the caller forgets to provide one.",
    "lesson": {
      "what": "You can give a parameter a default value using `=` inside the `def` parentheses. If the caller provides data, the default is ignored. If the caller provides nothing, the default is used.\n\n**Important:** Parameters with defaults must go *after* normal parameters.",
      "symbols": [
        {
          "code": "role=\"scout\"",
          "meaning": "Provides a default fallback value."
        }
      ],
      "example": {
        "code": "def badge(name, role=\"scout\"):\n    print(f\"{name}: {role}\")\n\nbadge(\"Mia\")\nbadge(\"Ari\", \"guide\")",
        "stdout": "Mia: scout\nAri: guide",
        "stderr": "",
        "explanation": "Because the first call missed a second argument, `\"scout\"` filled in automatically."
      },
      "why": "Defaults make functions easier to call because you don't have to provide data for every single option."
    },
    "challenge": {
      "brief": "Give the `badge` function a default `role` of `\"scout\"`, and call it with only `\"Mia\"`.",
      "successCriteria": [
        "Put the default after the required parameter.",
        "Produce exactly: `Mia: scout`."
      ],
      "starter": "def badge(name, role):\n    print(f\"{name}: {role}\")\n\nbadge(\"Mia\")",
      "hints": [
        "Change `def badge(name, role):` to `def badge(name, role=\"scout\"):`.",
        "Leave the call as `badge(\"Mia\")`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Provide a Default Argument complete. Your functions are flexible."
    }
  },
  {
    "id": 48,
    "title": "Checkpoint: Route Analyzer",
    "objective": "Define a function that takes a list, counts it, and returns a formatted message.",
    "lesson": {
      "what": "This checkpoint tests `def`, parameters, `return`, and combining them with earlier list tools.",
      "symbols": [
        {
          "code": "def function(param):",
          "meaning": "Defines a reusable function and names the value it receives."
        },
        {
          "code": "return",
          "meaning": "Sends the function's answer back to the line that called it."
        },
        {
          "code": "len()",
          "meaning": "Counts the number of stops in the route list."
        }
      ],
      "example": {
        "code": "def analyze(route):\n    return f\"Stops: {len(route)}\"\n\nprint(analyze([\"west\", \"north\"]))",
        "stdout": "Stops: 2",
        "stderr": "",
        "explanation": "The model analyzes a different route with two stops."
      },
      "why": "Writing functions that manipulate data and return strings is a core daily programming task."
    },
    "challenge": {
      "brief": "Define an `analyze(route)` function that counts the route list and returns the text `Stops: ` followed by the length.",
      "successCriteria": [
        "Define the function correctly.",
        "Use `len(route)` inside an f-string in the `return` line.",
        "Produce exactly: `Stops: 3`."
      ],
      "starter": "# Define analyze(route) here.\n\nprint(analyze([\"north\", \"east\", \"south\"]))",
      "hints": [
        "Start with `def analyze(route):`.",
        "Indent `return f\"Stops: {len(route)}\"` below it.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Route Analyzer complete. You have mastered basic functions."
    }
  },
  {
    "id": 49,
    "title": "Read an Error Message",
    "objective": "Identify and fix a bug by reading Python's error output.",
    "lesson": {
      "what": "An error message is a clue, not a dead end. When Python cannot continue, it shows where it stopped and names the kind of problem it found.\n\nThe full error report is called a \"traceback.\" Start with its last line, then use the line information above it to find the code that needs attention.",
      "symbols": [
        {
          "code": "TypeError",
          "meaning": "An error meaning Python cannot mix two different types of data (like numbers and text)."
        }
      ],
      "example": {
        "code": "number = \"4\"\nprint(number + 1)",
        "stdout": "",
        "stderr": "TypeError: can only concatenate str (not \"int\") to str",
        "explanation": "The traceback says we are trying to add a string (text) to an int (math number)."
      },
      "why": "Errors happen to everyone. Learning to read the traceback removes the panic from debugging."
    },
    "challenge": {
      "brief": "Repair the broken code by fixing the variable so it can be added to a number, resulting in `5`.",
      "successCriteria": [
        "Fix the code so it does not crash.",
        "Produce exactly: `5`."
      ],
      "starter": "number = \"4\"\nprint(number + 1)",
      "hints": [
        "`\"4\"` is text (a string) because of the quotes.",
        "Change it to a real math number by removing the quotes.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Read an Error Message complete. You used Python's clue to fix a bug."
    }
  },
  {
    "id": 50,
    "title": "Catch Division by Zero",
    "objective": "Use `try` and `except` to safely handle a math error without crashing.",
    "lesson": {
      "what": "`try` and `except` let you plan a safe fallback for a known problem. Python attempts the indented code under `try`; if the named error happens, it runs the matching `except` block instead of stopping the whole program.",
      "symbols": [
        {
          "code": "try:",
          "meaning": "Tells Python to attempt the indented code."
        },
        {
          "code": "except ZeroDivisionError:",
          "meaning": "Handles this specific math error and runs the fallback code."
        }
      ],
      "example": {
        "code": "try:\n    print(8 / 0)\nexcept ZeroDivisionError:\n    print(\"not possible\")",
        "stdout": "not possible",
        "stderr": "",
        "explanation": "The failing division jumps to a different fallback message instead of stopping the program."
      },
      "why": "Good programs expect some inputs or calculations to fail and respond with a clear, safe result."
    },
    "challenge": {
      "brief": "Catch dividing `10` by `0` and print `\"cannot divide\"` as the fallback.",
      "successCriteria": [
        "Indent `print(\"cannot divide\")` below `except ZeroDivisionError:`.",
        "Produce exactly: `cannot divide`."
      ],
      "starter": "try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    # Print the fallback.",
      "hints": [
        "Replace the note with `print(\"cannot divide\")`.",
        "Make sure it is indented exactly 4 spaces below `except`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Catch Division by Zero complete. You handled a math error safely."
    }
  },
  {
    "id": 51,
    "title": "Catch Number Conversion Errors",
    "objective": "Use `try` and `except` to catch when `int()` fails to convert text.",
    "lesson": {
      "what": "If you ask Python to turn `\"map\"` into a number using `int(\"map\")`, it crashes with a `ValueError` because words aren't numbers. We can catch this specific error.",
      "symbols": [
        {
          "code": "ValueError",
          "meaning": "The error name for when a value can't be converted."
        }
      ],
      "example": {
        "code": "text = \"north\"\ntry:\n    print(int(text))\nexcept ValueError:\n    print(\"use digits\")",
        "stdout": "use digits",
        "stderr": "",
        "explanation": "The named value \"north\" cannot become an integer, so the matching handler runs."
      },
      "why": "When taking user input, users often type words when you ask for numbers. Catching this prevents your program from breaking."
    },
    "challenge": {
      "brief": "Catch the failed `int()` conversion and print `\"not a number\"`.",
      "successCriteria": [
        "Use `except ValueError:` to catch the crash.",
        "Print exactly: `not a number`."
      ],
      "starter": "try:\n    print(int(\"map\"))\nexcept:\n    # Fix the except line and print the fallback.\n    pass",
      "hints": [
        "Change `except:` to `except ValueError:`.",
        "Replace `pass` with `print(\"not a number\")`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Number Conversion Errors complete. Bad data can't stop you."
    }
  },
  {
    "id": 52,
    "title": "Build a Safe Converter",
    "objective": "Define a function that safely converts text to a number, returning `0` if it fails.",
    "lesson": {
      "what": "You can put `try` and `except` directly inside a function. If the `try` succeeds, you `return` the converted number. If it triggers the `except` block, you `return` a safe default, like 0.",
      "symbols": [
        {
          "code": "return int(text)",
          "meaning": "Returns the successful number."
        },
        {
          "code": "return 0",
          "meaning": "Returns a safe backup if it fails."
        }
      ],
      "example": {
        "code": "def safe_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(safe_number(\"7\"))\nprint(safe_number(\"map\"))",
        "stdout": "7\n0",
        "stderr": "",
        "explanation": "`\"7\"` converts successfully and returns `7`. `\"map\"` raises a `ValueError`, so the fallback path returns `0`."
      },
      "why": "Wrapping dangerous code inside a safe function cleans up the rest of your program."
    },
    "challenge": {
      "brief": "Define `safe_number(text)` to return the integer if successful, or `0` if it fails.",
      "successCriteria": [
        "Return from both the `try` and `except` paths.",
        "Produce exactly: `0`."
      ],
      "starter": "def safe_number(text):\n    # Try int(text); return 0 for ValueError.\n\nprint(safe_number(\"map\"))",
      "hints": [
        "Add `try:` and indent `return int(text)` under it.",
        "Add `except ValueError:` and indent `return 0` under it.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Safe Converter complete. You have built a shield for your data."
    }
  },
  {
    "id": 53,
    "title": "Stop Early for Invalid Data",
    "objective": "Use `if` and `return` to stop a function early if a rule is broken.",
    "lesson": {
      "what": "When a function hits `return`, it stops immediately. You can use an `if` statement at the top of a function to check for bad data, and `return` an error instantly. This is called an \"early return\" or \"guard clause\".",
      "symbols": [
        {
          "code": "if value <= 0:",
          "meaning": "Checks if the number breaks the rule."
        },
        {
          "code": "return \"invalid\"",
          "meaning": "Exits immediately with an error message."
        }
      ],
      "example": {
        "code": "def positive(text):\n    value = int(text)\n    if value <= 0:\n        return \"invalid\"\n    return value\n\nprint(positive(\"-2\"))",
        "stdout": "invalid",
        "stderr": "",
        "explanation": "The different negative sample reaches the early return before the final return."
      },
      "why": "Guard clauses stop bad data before it ruins the rest of your function's math."
    },
    "challenge": {
      "brief": "Return exactly `\"invalid\"` early if the converted number is `0` or less.",
      "successCriteria": [
        "Put the `return \"invalid\"` inside the `if` block.",
        "Produce exactly: `invalid`."
      ],
      "starter": "def positive(text):\n    value = int(text)\n    # Return \"invalid\" for 0 or less.\n\nprint(positive(\"0\"))",
      "hints": [
        "Write `if value <= 0:` and indent `return \"invalid\"` under it.",
        "Add `return value` at the bottom, unindented from the `if`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Early Return complete. Your functions can defend themselves."
    }
  },
  {
    "id": 54,
    "title": "Checkpoint: Safe Score",
    "objective": "Define a function that safely calculates an average, guarding against division by zero.",
    "lesson": {
      "what": "This checkpoint tests writing a function that checks for a math rule (you can't divide by zero) and uses an early return.",
      "symbols": [
        {
          "code": "if count == 0:",
          "meaning": "Checks for zero before Python tries to divide by it."
        },
        {
          "code": "return \"invalid\"",
          "meaning": "Stops the function early with a safe text result."
        },
        {
          "code": "return total / count",
          "meaning": "Returns the average only after the zero check has passed."
        }
      ],
      "example": {
        "code": "def safe_average(total, count):\n    if count == 0:\n        return \"no average\"\n    return total / count\n\nprint(safe_average(12, 0))",
        "stdout": "no average",
        "stderr": "",
        "explanation": "The zero guard returns the model's fallback before division happens."
      },
      "why": "Finding bugs by guarding your math prevents sudden crashes in the real world."
    },
    "challenge": {
      "brief": "Define `safe_average(total, count)`. If `count` is 0, return `\"invalid\"`. Otherwise, return `total / count`.",
      "successCriteria": [
        "Check `count == 0` before doing the math.",
        "Produce exactly: `invalid`."
      ],
      "starter": "def safe_average(total, count):\n    # Guard zero before dividing.\n\nprint(safe_average(10, 0))",
      "hints": [
        "Add `if count == 0:` and `return \"invalid\"`.",
        "Add `return total / count` on the bottom line.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Safe Score complete. You have mastered safe mathematics."
    }
  },
  {
    "id": 55,
    "title": "Open a File Safely",
    "objective": "Open a text file to write data into it.",
    "lesson": {
      "what": "Think of `open()` as opening a notebook your program can read or write. In this course, the notebook is a file inside the mission's private workspace.\n\nUse `with open(\"filename.txt\", \"w\") as file:` to open it in write mode. The `\"w\"` creates the file or replaces its earlier contents. Indented lines use the open file; when the `with` block ends, Python closes it automatically.",
      "symbols": [
        {
          "code": "with open",
          "meaning": "Opens the file safely."
        },
        {
          "code": "\"w\"",
          "meaning": "Write mode."
        },
        {
          "code": "as file:",
          "meaning": "Gives the opened file the temporary name `file`."
        }
      ],
      "example": {
        "code": "with open(\"journal.txt\", \"w\") as file:\n    file.write(\"camp\")\nprint(\"stored\")",
        "stdout": "stored",
        "stderr": "",
        "explanation": "The with block safely closes a different file before the status is printed."
      },
      "why": "Files let one part of a program save text that another part can read later in the same workflow."
    },
    "challenge": {
      "brief": "Open `note.txt` for writing, write `\"ready\"`, and print `\"saved\"` to the screen.",
      "successCriteria": [
        "The `file.write()` line must be indented inside `with`.",
        "`print(\"saved\")` must *not* be indented.",
        "Produce exactly: `saved`."
      ],
      "starter": "with open(\"note.txt\", \"w\") as file:\n    # Write ready.\nprint(\"saved\")",
      "hints": [
        "Replace the note with `file.write(\"ready\")`.",
        "Make sure it is indented exactly 4 spaces.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Open a File complete. You can create a record in the mission workspace."
    }
  },
  {
    "id": 56,
    "title": "Write Text to an Open File",
    "objective": "Use the `write` instruction to put text into a file.",
    "lesson": {
      "what": "Once a file is open in `\"w\"` mode, `file.write(\"text\")` pushes that exact text into the file. It does not print to the screen.",
      "symbols": [
        {
          "code": "file.write()",
          "meaning": "Pushes text into the opened file."
        }
      ],
      "example": {
        "code": "with open(\"journal.txt\", \"w\") as file:\n    file.write(\"River\")\nprint(\"entry written\")",
        "stdout": "entry written",
        "stderr": "",
        "explanation": "write() places different text into the open journal file."
      },
      "why": "Writing strings to a file is the core of creating logs, saved games, or reports."
    },
    "challenge": {
      "brief": "Write `\"trail\"` to `note.txt` and print `\"written\"` to the screen.",
      "successCriteria": [
        "Call `file.write(\"trail\")`.",
        "Produce exactly: `written`."
      ],
      "starter": "with open(\"note.txt\", \"w\") as file:\n    # Write trail.\nprint(\"written\")",
      "hints": [
        "Replace the note with `file.write(\"trail\")`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Write Text complete. Your data is safely stored."
    }
  },
  {
    "id": 57,
    "title": "Put Lines in a Text File",
    "objective": "Write two different lines of text into a file using the newline symbol `\\n`.",
    "lesson": {
      "what": "Unlike `print()`, `file.write()` does *not* automatically start a new line. If you write twice, the words smash together. \n\nTo force a new line inside a file, put `\\n` inside your text string. It acts like pressing Enter.",
      "symbols": [
        {
          "code": "\\n",
          "meaning": "The invisible symbol that forces a new line."
        }
      ],
      "example": {
        "code": "with open(\"route.txt\", \"w\") as file:\n    file.write(\"north\\neast\")\nprint(\"route saved\")",
        "stdout": "route saved",
        "stderr": "",
        "explanation": "\\n separates the two route words inside the file."
      },
      "why": "`\\n` lets you format text files neatly so they can be read as a list."
    },
    "challenge": {
      "brief": "Write `\"rope\"` and `\"map\"` on separate file lines, then print `\"two lines\"` to the screen.",
      "successCriteria": [
        "Put `\\n` exactly between rope and map inside one quoted string.",
        "Produce exactly: `two lines`."
      ],
      "starter": "with open(\"note.txt\", \"w\") as file:\n    # Write rope then map with \\n.\nprint(\"two lines\")",
      "hints": [
        "Change the note to `file.write(\"rope\\nmap\")`.",
        "Do not put spaces around the `\\n`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Put Lines in a File complete. You can format documents."
    }
  },
  {
    "id": 58,
    "title": "Read a Whole File",
    "objective": "Open a text file and read everything inside it at once.",
    "lesson": {
      "what": "To read a file, use `with open(\"filename.txt\") as file:`. Notice there is no `\"w\"`. Without `\"w\"`, Python opens the file in read mode.\n\n`file.read()` grabs all the text inside the file as one giant string, which you can then print.",
      "symbols": [
        {
          "code": "with open(\"filename\")",
          "meaning": "Opens for reading."
        },
        {
          "code": "file.read()",
          "meaning": "Reads all the text."
        }
      ],
      "example": {
        "code": "with open(\"journal.txt\", \"w\") as file:\n    file.write(\"camp\")\nwith open(\"journal.txt\") as file:\n    print(file.read())",
        "stdout": "camp",
        "stderr": "",
        "explanation": "read() returns all the text from the reopened journal."
      },
      "why": "Reading files is how you load data, save games, or config settings back into your program."
    },
    "challenge": {
      "brief": "Write `\"trail\"` to `note.txt`, then use a second `with open` to read and print the whole file.",
      "successCriteria": [
        "Use a second `with open` block for reading.",
        "Use `print(file.read())`.",
        "Produce exactly: `trail`."
      ],
      "starter": "with open(\"note.txt\", \"w\") as file:\n    file.write(\"trail\")\n\n# Reopen the file and print file.read().",
      "hints": [
        "Create a new block: `with open(\"note.txt\") as file:`",
        "Indent `print(file.read())` below it.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Read a Whole File complete. You can retrieve saved records."
    }
  },
  {
    "id": 59,
    "title": "Read a File One Line at a Time",
    "objective": "Use a `for` loop to read a text file line by line.",
    "lesson": {
      "what": "You can use a `for` loop directly on an opened file. `for line in file:` pulls out the text one line at a time.",
      "symbols": [
        {
          "code": "for line in file:",
          "meaning": "Loops through the file line by line."
        }
      ],
      "example": {
        "code": "with open(\"route.txt\", \"w\") as file:\n    file.write(\"north\\neast\\n\")\n\nwith open(\"route.txt\") as file:\n    for line in file:\n        print(line)",
        "stdout": "north\n\neast\n",
        "stderr": "",
        "explanation": "Each stored line ending combines with print() to leave a blank display line."
      },
      "why": "If a file has 10,000 lines, reading it line-by-line is much safer and uses less computer memory than grabbing it all at once."
    },
    "challenge": {
      "brief": "Write `\"rope\\nmap\"` to a file, reopen it, and loop through its lines, printing them.",
      "successCriteria": [
        "Loop with `for line in file:`.",
        "Print `line`."
      ],
      "starter": "with open(\"note.txt\", \"w\") as file:\n    file.write(\"rope\\nmap\")\n\nwith open(\"note.txt\") as file:\n    # Loop through the lines and print them.",
      "hints": [
        "Indent `for line in file:` under the `with` block.",
        "Indent `print(line)` under the `for` loop.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Read One Line at a Time complete."
    }
  },
  {
    "id": 60,
    "title": "Remove Line Endings with strip()",
    "objective": "Clean up messy text lines by stripping off hidden line endings.",
    "lesson": {
      "what": "Because text file lines often have hidden `\\n` characters attached to them, printing them causes double-spacing. \n\nYou can fix this by attaching `.strip()` to the text. It scrubs off hidden line-endings and extra spaces from the edges.",
      "symbols": [
        {
          "code": ".strip()",
          "meaning": "Scrubs hidden spaces and line endings (`\\n`) off the text."
        }
      ],
      "example": {
        "code": "line = \"rope\\n\"\nprint(line.strip())",
        "stdout": "rope",
        "stderr": "",
        "explanation": "strip() removes the hidden line ending from a different line of text."
      },
      "why": "Data from files is always messy. `.strip()` cleans it up so you can actually use it."
    },
    "challenge": {
      "brief": "Use `.strip()` to print the `line` variable without its hidden line ending.",
      "successCriteria": [
        "Call `line.strip()` directly inside `print()`.",
        "Produce exactly: `map`."
      ],
      "starter": "line = \"map\\n\"\nprint(line)",
      "hints": [
        "Change `print(line)` to `print(line.strip())`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Clean Text complete. Your file data is now tidy."
    }
  },
  {
    "id": 61,
    "title": "Checkpoint: Score Log",
    "objective": "Write scores to a file, read them back line by line, convert them, and print their total.",
    "lesson": {
      "what": "This checkpoint combines writing files, `\\n`, reading line-by-line, `.strip()`, `int()`, and the accumulator `+=` pattern.",
      "symbols": [
        {
          "code": "file.write(f\"{score}\\n\")",
          "meaning": "Writes one score followed by a new-line character into the file."
        },
        {
          "code": "for line in file:",
          "meaning": "Reads one line from the open file on each loop turn."
        },
        {
          "code": "int(line.strip())",
          "meaning": "Removes the line ending, then turns the remaining number text into an integer."
        }
      ],
      "example": {
        "code": "scores = [3, 4, 5]\n\nwith open(\"scores.txt\", \"w\") as file:\n    for score in scores:\n        file.write(f\"{score}\\n\")\n\ntotal = 0\nwith open(\"scores.txt\") as file:\n    for line in file:\n        clean_number = int(line.strip())\n        total += clean_number\n\nprint(total)",
        "stdout": "12",
        "stderr": "",
        "explanation": "The first `with` block writes `3`, `4`, and `5` on separate lines. The second block strips each line ending, converts the text to a number, and adds the values to make `12`."
      },
      "why": "This represents a real-world task: reading messy text logs and turning them into real math totals."
    },
    "challenge": {
      "brief": "Write 3, 4, and 5 into `scores.txt`, then read them back and print their total.",
      "successCriteria": [
        "Use `int(line.strip())` to convert the text back to a number.",
        "Produce exactly: `12`."
      ],
      "starter": "scores = [3, 4, 5]\n\n# Write scores.txt\nwith open(\"scores.txt\", \"w\") as file:\n    for score in scores:\n        file.write(f\"{score}\\n\")\n\ntotal = 0\n# Read scores.txt and total the lines",
      "hints": [
        "Open the file again: `with open(\"scores.txt\") as file:`",
        "Loop through the lines: `for line in file:`",
        "Inside the loop, clean and convert: `value = int(line.strip())` Add to total: `total += value` Print total at the very end, unindented."
      ],
      "success": "Score Log complete. You can successfully process text files into math."
    }
  },
  {
    "id": 62,
    "title": "Import a Module",
    "objective": "Bring extra Python tools into your program using `import`.",
    "lesson": {
      "what": "Python comes with organized toolboxes called \"modules.\" Use `import` when your program needs the tools from one of them.\n\nFor example, `import math` makes tools such as `math.sqrt()` available while keeping their names grouped under `math`.",
      "symbols": [
        {
          "code": "import module_name",
          "meaning": "Unlocks a toolbox of extra instructions."
        }
      ],
      "example": {
        "code": "import math\nprint(math.sqrt(25))",
        "stdout": "5.0",
        "stderr": "",
        "explanation": "The imported math toolbox calculates the square root of a different number."
      },
      "why": "Modules let you reuse reliable tools instead of rebuilding every calculation yourself."
    },
    "challenge": {
      "brief": "Import `math` and print the square root of 9.",
      "successCriteria": [
        "Use `import math`.",
        "Call `math.sqrt(9)`.",
        "Produce exactly: `3.0`."
      ],
      "starter": "import math\nprint(0)",
      "hints": [
        "Replace `0` with `math.sqrt(9)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Import complete. You have unlocked new capabilities."
    }
  },
  {
    "id": 63,
    "title": "Call math.sqrt()",
    "objective": "Use a tool from inside an imported module using a dot.",
    "lesson": {
      "what": "When you import a module like `math`, you have to type `math.` (with a dot) before the specific tool name so Python knows where to find it.",
      "symbols": [
        {
          "code": "module.tool()",
          "meaning": "How you access a specific tool from a toolbox."
        }
      ],
      "example": {
        "code": "import math\nprint(math.sqrt(36))",
        "stdout": "6.0",
        "stderr": "",
        "explanation": "math.sqrt() returns the number whose square is 36."
      },
      "why": "The dot system keeps names organized so your program doesn't confuse a tool called `math.sqrt` with one of your own functions."
    },
    "challenge": {
      "brief": "Print the square root of 16 using `math.sqrt()`.",
      "successCriteria": [
        "`sqrt` must be called through `math.`",
        "Produce exactly: `4.0`."
      ],
      "starter": "import math\nprint(0)",
      "hints": [
        "Replace `0` with `math.sqrt(16)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Module Tools complete."
    }
  },
  {
    "id": 64,
    "title": "Round Up with math.ceil()",
    "objective": "Use the `math.ceil()` tool to round numbers upward.",
    "lesson": {
      "what": "`math.ceil()` stands for \"ceiling\". It always pushes a decimal number upward to the next whole number, no matter how small the decimal is.",
      "symbols": [
        {
          "code": "math.ceil()",
          "meaning": "Rounds upward to the nearest integer."
        }
      ],
      "example": {
        "code": "import math\nprint(math.ceil(7 / 3))",
        "stdout": "3",
        "stderr": "",
        "explanation": "7 divided by 3 is a little more than 2, so ceil() rounds upward to 3."
      },
      "why": "If you need 4.2 cars for a trip, you can't take 0.2 cars. You must take 5 cars. `ceil()` handles this real-world math."
    },
    "challenge": {
      "brief": "Print `math.ceil(4.2)`.",
      "successCriteria": [
        "Use `math.ceil()`.",
        "Produce exactly: `5`."
      ],
      "starter": "import math\nprint(0)",
      "hints": [
        "Replace `0` with `math.ceil(4.2)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Round Up complete. You can calculate physical requirements."
    }
  },
  {
    "id": 65,
    "title": "Reset a Random Sequence",
    "objective": "Use a \"seed\" to make random numbers behave predictably.",
    "lesson": {
      "what": "Random results normally change from one run to the next. A seed gives Python a repeatable starting point, which is useful while you learn or test.\n\nCall `random.seed(number)` before the random operations. In this mission, the same seed followed by the same calls produces the same number sequence each time.",
      "symbols": [
        {
          "code": "import random",
          "meaning": "Unlocks random tools."
        },
        {
          "code": "random.seed(7)",
          "meaning": "Locks the random generator to a specific sequence."
        }
      ],
      "example": {
        "code": "import random\nrandom.seed(3)\nprint(random.randint(1, 6))",
        "stdout": "2",
        "stderr": "",
        "explanation": "Seed 3 makes this different first die roll repeat as 2."
      },
      "why": "Seeding is vital for testing games and programs so you can fix bugs in predictable conditions."
    },
    "challenge": {
      "brief": "Seed `random` with `7`, then print `random.randint(1, 6)`.",
      "successCriteria": [
        "Call `random.seed(7)` before the roll.",
        "Produce exactly: `3`."
      ],
      "starter": "import random\n# Seed with 7, then print one die roll.",
      "hints": [
        "Type `random.seed(7)`.",
        "On the next line type `print(random.randint(1, 6))`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Seed complete. Your randomness is now controlled."
    }
  },
  {
    "id": 66,
    "title": "Choose a Random Whole Number",
    "objective": "Use `randint` to pick a random number between two boundaries.",
    "lesson": {
      "what": "`random.randint(start, stop)` stands for \"random integer\". It picks a random whole number. \n**Important:** Unlike `range`, `randint` includes *both* the start and stop numbers!",
      "symbols": [
        {
          "code": "random.randint(1, 6)",
          "meaning": "Picks a random number from 1 to 6 (inclusive)."
        }
      ],
      "example": {
        "code": "import random\nrandom.seed(5)\nprint(random.randint(1, 6))",
        "stdout": "5",
        "stderr": "",
        "explanation": "randint includes both boundaries, and seed 5 makes this sample repeat as 5."
      },
      "why": "This is how games roll dice, pick enemy damage, or choose loot."
    },
    "challenge": {
      "brief": "Seed `random` with `2` and print a whole number from `1` through `6`.",
      "successCriteria": [
        "The `randint` boundaries must be 1 and 6.",
        "Produce exactly: `1`."
      ],
      "starter": "import random\nrandom.seed(2)\nprint(0)",
      "hints": [
        "Replace `0` with `random.randint(1, 6)`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Random Integer complete. The dice are ready."
    }
  },
  {
    "id": 67,
    "title": "Checkpoint: Expedition Planner",
    "objective": "Use `math.ceil` to calculate required trips, and `random.randint` to simulate a die roll.",
    "lesson": {
      "what": "This checkpoint combines multiple tools from different modules (`math` and `random`) in the same program.",
      "symbols": [
        {
          "code": "import math`, `import random",
          "meaning": "Make the `math` and `random` toolboxes available in this program."
        },
        {
          "code": "math.ceil()",
          "meaning": "Rounds a number up to the next whole number."
        },
        {
          "code": "random.seed()`, `random.randint()",
          "meaning": "Set a repeatable random starting point, then choose an integer in a range."
        }
      ],
      "example": {
        "code": "import math\nimport random\n\ndistance = 10\ntrips = math.ceil(distance / 4)\nrandom.seed(3)\nroll = random.randint(1, 6)\nprint(trips)\nprint(roll)",
        "stdout": "3\n2",
        "stderr": "",
        "explanation": "The model combines a different trip distance and seed from the checkpoint."
      },
      "why": "Real programs often rely on many different toolboxes working together."
    },
    "challenge": {
      "brief": "Calculate upward trips for distance 9 in groups of 4. Then print a seeded die roll (seed 7).",
      "successCriteria": [
        "Use `math.ceil(distance / 4)` to calculate trips.",
        "Produce exactly `3` and `3` on separate lines."
      ],
      "starter": "import math\nimport random\n\ndistance = 9\n# Calculate trips using math.ceil and print it.\n\n\n# Seed with 7, roll 1 to 6, and print it.",
      "hints": [
        "`trips = math.ceil(distance / 4)`",
        "`print(trips)`",
        "`random.seed(7)` `print(random.randint(1, 6))`"
      ],
      "success": "Expedition Planner complete. You are using advanced tools."
    }
  },
  {
    "id": 68,
    "title": "Import One Tool",
    "objective": "Import a single specific tool from a module, instead of the whole toolbox.",
    "lesson": {
      "what": "If you only need one tool, you can use `from module import tool`. \nWhen you do this, you do *not* use the dot notation anymore. You can just type the tool name directly.",
      "symbols": [
        {
          "code": "from statistics import mean",
          "meaning": "Pulls out only the `mean` tool."
        },
        {
          "code": "mean()",
          "meaning": "Used directly, without `statistics.` in front of it."
        }
      ],
      "example": {
        "code": "from statistics import mean\nprint(mean([1, 3, 5]))",
        "stdout": "3",
        "stderr": "",
        "explanation": "The directly imported mean() returns the average of a different list."
      },
      "why": "This makes your code shorter and easier to read when you use a specific tool heavily."
    },
    "challenge": {
      "brief": "Import `mean` and print the mean of the list `[2, 4, 6]`.",
      "successCriteria": [
        "Use `from statistics import mean`.",
        "Call `mean` with the list.",
        "Produce exactly: `4`."
      ],
      "starter": "from statistics import mean\nprint(0)",
      "hints": [
        "Replace `0` with `mean([2, 4, 6])`. Note the square brackets for the list!",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Specific Import complete. Your code is clean and direct."
    }
  },
  {
    "id": 69,
    "title": "Give an Imported Tool a Short Name",
    "objective": "Import a tool and instantly rename it using `as`.",
    "lesson": {
      "what": "Sometimes tool names are too long or confusing. You can rename them at the exact moment you import them using `as my_name`.",
      "symbols": [
        {
          "code": "import mean as average",
          "meaning": "Renames the tool to `average`."
        }
      ],
      "example": {
        "code": "from statistics import mean as average\nprint(average([4, 8]))",
        "stdout": "6",
        "stderr": "",
        "explanation": "The alias average calls mean() for a different pair of numbers."
      },
      "why": "This lets you customize foreign code to fit the vocabulary of your own program."
    },
    "challenge": {
      "brief": "Import `mean as average` and print the `average` of the list `[3, 5]`.",
      "successCriteria": [
        "Use `average(...)` after the import alias.",
        "Produce exactly: `4`."
      ],
      "starter": "from statistics import mean as average\nprint(0)",
      "hints": [
        "Replace `0` with `average([3, 5])`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Rename complete. You can adapt tools to your needs."
    }
  },
  {
    "id": 70,
    "title": "Combine Module Results in a Function",
    "objective": "Nest one module tool inside another module tool.",
    "lesson": {
      "what": "Functions process data from the inside out. You can calculate the `mean` of a list, and immediately wrap that result inside `math.ceil` to round it up in a single line of code.",
      "symbols": [
        {
          "code": "math.ceil(mean(items))",
          "meaning": "Calculates the mean first, then rounds the result up."
        }
      ],
      "example": {
        "code": "from statistics import mean\nimport math\n\ndef planned(items):\n    return math.ceil(mean(items))\n\nprint(planned([4, 5, 6]))",
        "stdout": "5",
        "stderr": "",
        "explanation": "The function nests the same tools around a different list and result."
      },
      "why": "Nesting functions lets you write complex transformations cleanly."
    },
    "challenge": {
      "brief": "Define `planned(items)` to return the upward-rounded mean of the items.",
      "successCriteria": [
        "Nest `mean(items)` exactly inside `math.ceil(...)`.",
        "Produce exactly: `3`."
      ],
      "starter": "from statistics import mean\nimport math\n\ndef planned(items):\n    # Return ceil(mean(items)).\n\nprint(planned([2, 3, 4]))",
      "hints": [
        "Replace the note with `return math.ceil(mean(items))`.",
        "Ensure it is properly indented.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Combine Results complete. Your tools are working together."
    }
  },
  {
    "id": 71,
    "title": "Choose a Repeatable List Item",
    "objective": "Use a seeded random number as the position to pick an item from a list.",
    "lesson": {
      "what": "You can put `random.randint` *inside* the square brackets of a list `[ ]` to pick a random item. \n**Important:** The valid positions for a list start at 0, and end at `len(items) - 1`.",
      "symbols": [
        {
          "code": "len(items) - 1",
          "meaning": "The index of the very last item in a list."
        },
        {
          "code": "items[random.randint(...)]",
          "meaning": "Picks a random position from the list."
        }
      ],
      "example": {
        "code": "import random\nitems = [\"rope\", \"map\", \"lamp\"]\n\nrandom.seed(1)\nindex = random.randint(0, len(items) - 1)\nprint(items[index])",
        "stdout": "rope",
        "stderr": "",
        "explanation": "Seed `1` makes the chosen index `0` for this run, and index `0` selects `\"rope\"` from the list."
      },
      "why": "This is how programs randomly select daily tips, enemy spawns, or lottery winners."
    },
    "challenge": {
      "brief": "Use a seeded random index to print one item from the `items` list.",
      "successCriteria": [
        "Use `len(items) - 1` as the stop number for randint.",
        "Produce exactly: `rope`."
      ],
      "starter": "import random\nitems = [\"rope\", \"map\", \"lamp\"]\n\n# Seed with 1 and choose a valid index.",
      "hints": [
        "Type `random.seed(1)`.",
        "On the next line, type `print(items[random.randint(0, len(items) - 1)])`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Random List Item complete. You can select elements dynamically."
    }
  },
  {
    "id": 72,
    "title": "Checkpoint: Mission Forecast",
    "objective": "Return multiple pieces of data from a function as a tuple.",
    "lesson": {
      "what": "A function usually returns one thing. But if you separate multiple things with commas in the `return` statement, Python automatically packs them into a tuple!",
      "symbols": [
        {
          "code": "return value1, value2",
          "meaning": "Automatically creates a tuple `(value1, value2)`."
        }
      ],
      "example": {
        "code": "from statistics import mean\nimport math\nimport random\n\ndef forecast(values, items):\n    random.seed(1)\n    \n    rounded_mean = math.ceil(mean(values))\n    random_item = items[random.randint(0, len(items) - 1)]\n    \n    return rounded_mean, random_item\n\nprint(forecast([2, 3, 4], [\"rope\", \"map\", \"lamp\"]))",
        "stdout": "(3, 'rope')",
        "stderr": "",
        "explanation": "The function rounds the mean to `3`, chooses `\"rope\"` with the seeded index, and the comma in `return` packs both results into one tuple."
      },
      "why": "This allows a single function to deliver a complex package of results all at once."
    },
    "challenge": {
      "brief": "Return a rounded mean and a repeatable chosen item as one tuple from the `forecast` function.",
      "successCriteria": [
        "Return both results separated by a comma.",
        "Produce exactly: `(3, 'rope')`."
      ],
      "starter": "from statistics import mean\nimport math\nimport random\n\ndef forecast(values, items):\n    random.seed(1)\n    # calculate rounded mean\n    # calculate random item\n    # return both separated by a comma\n\nprint(forecast([2, 3, 4], [\"rope\", \"map\", \"lamp\"]))",
      "hints": [
        "`rounded = math.ceil(mean(values))`",
        "`item = items[random.randint(0, len(items) - 1)]`",
        "`return rounded, item`"
      ],
      "success": "Mission Forecast complete. You are returning complex data."
    }
  },
  {
    "id": 73,
    "title": "Define a Class",
    "objective": "Define a Class blueprint using the `class` keyword.",
    "lesson": {
      "what": "Think of a class as a blueprint for building a kind of object. Each object can keep its own data and use actions defined by that blueprint.\n\nDefine a class with `class Name:`. Python programmers usually begin class names with a capital letter. If the class has no instructions yet, indent `pass` as a placeholder so the blueprint is valid.",
      "symbols": [
        {
          "code": "class Explorer:",
          "meaning": "Defines the blueprint."
        },
        {
          "code": "pass",
          "meaning": "A placeholder that does nothing."
        }
      ],
      "example": {
        "code": "class Waypoint:\n    pass\n\nprint(\"Waypoint ready\")",
        "stdout": "Waypoint ready",
        "stderr": "",
        "explanation": "pass keeps this different empty blueprint valid until it gains behavior."
      },
      "why": "Classes allow you to model complex things like Players, Enemies, or Vehicles, keeping their data and behavior bundled neatly together."
    },
    "challenge": {
      "brief": "Define an `Explorer` class with a `pass` placeholder, and print `\"Explorer ready\"`.",
      "successCriteria": [
        "Use `class Explorer:`.",
        "Indent `pass` under it.",
        "Produce exactly: `Explorer ready`."
      ],
      "starter": "# Define the class Explorer here.\n\nprint(\"Explorer ready\")",
      "hints": [
        "Type `class Explorer:`",
        "Indent `pass` exactly 4 spaces below it.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Define a Class complete. Your blueprint is drawn."
    }
  },
  {
    "id": 74,
    "title": "Make an Object from a Class",
    "objective": "Use the class blueprint to construct a real object.",
    "lesson": {
      "what": "A `class` is just a blueprint. To actually build the object, you call the class name followed by parentheses `()`, exactly like calling a function. \n\nThis constructs a new object, which you can store in a variable.",
      "symbols": [
        {
          "code": "Explorer()",
          "meaning": "Triggers the blueprint and builds a new object."
        }
      ],
      "example": {
        "code": "class Waypoint:\n    pass\n\nmarker = Waypoint()\nprint(\"Waypoint\")",
        "stdout": "Waypoint",
        "stderr": "",
        "explanation": "Calling Waypoint() constructs a marker object from a different blueprint."
      },
      "why": "You can use one blueprint to build hundreds of unique objects (like 100 different enemies in a game)."
    },
    "challenge": {
      "brief": "Make an object from `Explorer`, store it in `scout`, and print its class name text.",
      "successCriteria": [
        "Call the class name with parentheses `Explorer()`.",
        "Store it in `scout`."
      ],
      "starter": "class Explorer:\n    pass\n\n# Make scout from Explorer below.\n\nprint(\"Explorer\")",
      "hints": [
        "Type `scout = Explorer()`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Make an Object complete. Your blueprint has become a reality."
    }
  },
  {
    "id": 75,
    "title": "Run Setup with __init__",
    "objective": "Use `__init__` to automatically run code exactly when an object is built.",
    "lesson": {
      "what": "`__init__` is the setup step for a new object. When you construct an object, Python calls this special method automatically before you use the object.\n\nIn the instance methods used in this course, the first parameter is `self`. It means \"this object\" and lets the setup code store data on the object being built.",
      "symbols": [
        {
          "code": "def __init__(self):",
          "meaning": "The setup function that runs automatically."
        },
        {
          "code": "self",
          "meaning": "The object itself."
        }
      ],
      "example": {
        "code": "class Beacon:\n    def __init__(self):\n        print(\"active\")\n\nBeacon()",
        "stdout": "active",
        "stderr": "",
        "explanation": "Constructing a Beacon automatically runs its setup method."
      },
      "why": "`__init__` is where you set up the starting stats and data for a new object (like starting health = 100)."
    },
    "challenge": {
      "brief": "Make `Explorer` print `\"ready\"` from inside `__init__` when a new object is constructed.",
      "successCriteria": [
        "`__init__` must receive `self` as its parameter.",
        "Produce exactly: `ready`."
      ],
      "starter": "class Explorer:\n    def __init__(self):\n        # Print ready.\n        pass\n\nExplorer()",
      "hints": [
        "Replace `pass` with `print(\"ready\")`.",
        "Keep it indented exactly 8 spaces (4 spaces inside the class, 4 more inside the function).",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Setup with init complete. Your objects now initialize themselves."
    }
  },
  {
    "id": 76,
    "title": "Store Data on an Object",
    "objective": "Use `self` to attach data directly to the object.",
    "lesson": {
      "what": "Variables inside a function disappear when the function ends. But if you attach a variable to `self` (like `self.name = \"Mia\"`), the object holds onto that data permanently. \n\nData attached to an object is called an \"attribute\".",
      "symbols": [
        {
          "code": "self.name",
          "meaning": "Attaches the `name` data directly to the object."
        }
      ],
      "example": {
        "code": "class Guide:\n    def __init__(self, name):\n        self.name = name\n\nguide = Guide(\"Ari\")\nprint(guide.name)",
        "stdout": "Ari",
        "stderr": "",
        "explanation": "The Guide object keeps a different name on its own self attribute."
      },
      "why": "This is how an object remembers who it is and what stats it has as the program runs."
    },
    "challenge": {
      "brief": "Store `name` on a new Explorer inside `__init__`, and print it from `scout`.",
      "successCriteria": [
        "Assign `self.name = name` inside `__init__`.",
        "Produce exactly: `Mia`."
      ],
      "starter": "class Explorer:\n    def __init__(self, name):\n        # Store name on self.\n        pass\n\nscout = Explorer(\"Mia\")\nprint(scout.name)",
      "hints": [
        "Replace `pass` with `self.name = name`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Store Data complete. Your objects now have memories."
    }
  },
  {
    "id": 77,
    "title": "Read Data from an Object",
    "objective": "Look up an object's stored data using a dot.",
    "lesson": {
      "what": "Once an object has data glued to it (like `self.name`), you can read that data from outside the class by using the object's variable name, a dot `.`, and the attribute name.",
      "symbols": [
        {
          "code": "scout.name",
          "meaning": "Reads the `name` attribute belonging to the `scout` object."
        }
      ],
      "example": {
        "code": "class Explorer:\n    def __init__(self, name):\n        self.name = name\n\nscout = Explorer(\"Ari\")\nprint(scout.name)",
        "stdout": "Ari",
        "stderr": "",
        "explanation": "Dot access reads the different name stored on this Explorer object."
      },
      "why": "This allows the rest of your program to interact with the object's data."
    },
    "challenge": {
      "brief": "Construct `Mia` as an `Explorer` and print her name using dot access.",
      "successCriteria": [
        "Use the dot between `scout` and `name`.",
        "Produce exactly: `Mia`."
      ],
      "starter": "class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n# Construct scout and print the name.",
      "hints": [
        "Type `scout = Explorer(\"Mia\")`.",
        "Type `print(scout.name)` on the next line.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Read Data complete. You can inspect object properties."
    }
  },
  {
    "id": 78,
    "title": "Checkpoint: Explorer Card Class",
    "objective": "Build a class that accepts and stores multiple pieces of data, and print a formatted card.",
    "lesson": {
      "what": "This checkpoint combines `class`, `__init__`, multiple parameters, `self` attributes, and f-strings.",
      "symbols": [
        {
          "code": "def __init__(self, param1, param2):",
          "meaning": "Runs when an object is created and receives the starting values."
        },
        {
          "code": "self.attr1 = param1",
          "meaning": "Saves one starting value as data on this specific object."
        },
        {
          "code": "object.attr1",
          "meaning": "Reads a value that was stored on an object."
        }
      ],
      "example": {
        "code": "class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n\nguide = Explorer(\"Kai\", \"guide\")\nprint(f\"{guide.name}: {guide.role}\")",
        "stdout": "Kai: guide",
        "stderr": "",
        "explanation": "This model stores and formats a different explorer card."
      },
      "why": "Setting up objects with multiple stats is how you begin building real applications."
    },
    "challenge": {
      "brief": "Build an `Explorer` that stores `name` and `role`. Construct `\"Mia\"` the `\"scout\"`, and print her formatted card.",
      "successCriteria": [
        "Give `__init__` three things: `self`, `name`, and `role`.",
        "Store both on `self`.",
        "Produce exactly: `Mia: scout`."
      ],
      "starter": "class Explorer:\n    # Set up __init__ to store name and role.\n    pass\n\n# Make Mia the scout and print the card.",
      "hints": [
        "`def __init__(self, name, role):`",
        "`self.name = name`",
        "`self.role = role` `scout = Explorer(\"Mia\", \"scout\")` `print(f\"{scout.name}: {scout.role}\")`"
      ],
      "success": "Explorer Card Class complete. You have mastered data objects."
    }
  },
  {
    "id": 79,
    "title": "Give an Object a Method",
    "objective": "Add a custom function inside a class so the object can take action.",
    "lesson": {
      "what": "A function placed inside a class is called a \"method\". Methods define what an object can *do*. \n**Important:** Just like `__init__`, every method must have `self` as its first parameter so the object knows it is talking to itself.",
      "symbols": [
        {
          "code": "def signal(self):",
          "meaning": "A method belonging to the class."
        },
        {
          "code": "Explorer().signal()",
          "meaning": "Calls the method on the object."
        }
      ],
      "example": {
        "code": "class Beacon:\n    def status(self):\n        return \"active\"\n\nprint(Beacon().status())",
        "stdout": "active",
        "stderr": "",
        "explanation": "The status method gives a different object its own reusable action."
      },
      "why": "Objects shouldn't just hold data; they should perform actions related to that data (like a Player object having a `.jump()` method)."
    },
    "challenge": {
      "brief": "Give `Explorer` a `signal(self)` method that returns `\"ready\"`.",
      "successCriteria": [
        "`signal` must receive `self` first.",
        "Produce exactly: `ready`."
      ],
      "starter": "class Explorer:\n    def signal(self):\n        # Return ready.\n        pass\n\nprint(Explorer().signal())",
      "hints": [
        "Replace `pass` with `return \"ready\"`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Method complete. Your objects can now take action."
    }
  },
  {
    "id": 80,
    "title": "Give a Method More Information",
    "objective": "Give a method a parameter so it can accept data from the outside.",
    "lesson": {
      "what": "Methods can take parameters just like normal functions. The parameter goes *after* `self`. \nWhen you call the method later, you don't provide data for `self` (Python does that invisibly). You only provide data for the other parameters.",
      "symbols": [
        {
          "code": "def greet(self, name):",
          "meaning": "A method that accepts a `name`."
        },
        {
          "code": ".greet(\"Mia\")",
          "meaning": "Calls the method. Notice you only provide `\"Mia\"`, not `self`."
        }
      ],
      "example": {
        "code": "class Guide:\n    def greet(self, name):\n        return f\"Welcome, {name}\"\n\nprint(Guide().greet(\"Ari\"))",
        "stdout": "Welcome, Ari",
        "stderr": "",
        "explanation": "Only the name argument is supplied; Python provides self for this different greeting method."
      },
      "why": "Methods need outside information to do their jobs properly."
    },
    "challenge": {
      "brief": "Make `greet(self, name)` return an f-string `\"Hello, Mia\"`.",
      "successCriteria": [
        "Put `name` after `self` in the method parameters.",
        "Produce exactly: `Hello, Mia`."
      ],
      "starter": "class Explorer:\n    def greet(self, name):\n        # Return a greeting.\n        pass\n\nprint(Explorer().greet(\"Mia\"))",
      "hints": [
        "Replace `pass` with `return f\"Hello, {name}\"`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Method Parameters complete. Your objects can interact with the world."
    }
  },
  {
    "id": 81,
    "title": "Return Data from a Method",
    "objective": "Use a method to retrieve data stored on `self`.",
    "lesson": {
      "what": "A method can look at the object's own data by using `self.`. This allows methods to calculate or return things based on the object's hidden stats.",
      "symbols": [
        {
          "code": "return self.name",
          "meaning": "The method looks at its own stored `name` and returns it."
        }
      ],
      "example": {
        "code": "class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def label(self):\n        return self.name\n\nprint(Explorer(\"Ari\").label())",
        "stdout": "Ari",
        "stderr": "",
        "explanation": "The method returns a different object's stored name."
      },
      "why": "It is better to ask an object for its data using a method rather than digging into its attributes directly from the outside."
    },
    "challenge": {
      "brief": "Make the `label()` method return the object's stored name.",
      "successCriteria": [
        "Use `return self.name`.",
        "Produce exactly: `Mia`."
      ],
      "starter": "class Explorer:\n    def __init__(self, name):\n        self.name = name\n        \n    def label(self):\n        # Return the stored name.\n        pass\n\nprint(Explorer(\"Mia\").label())",
      "hints": [
        "Replace `pass` with `return self.name`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Return Data complete. Objects can report their status."
    }
  },
  {
    "id": 82,
    "title": "Change an Object's State",
    "objective": "Use a method to update an object's internal data using `+=`.",
    "lesson": {
      "what": "Methods can change the data stored on `self`. If an object has a `self.count` that starts at 0, a method can use `self.count += 1` to increase it. \n\nWhen an object's internal data changes, we say its \"state\" has changed.",
      "symbols": [
        {
          "code": "self.count += 1",
          "meaning": "Changes the object's internal state."
        }
      ],
      "example": {
        "code": "class Pack:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\npack = Pack()\npack.add()\npack.add()\nprint(pack.count)",
        "stdout": "2",
        "stderr": "",
        "explanation": "Two method calls change this model object's state from 0 to 2."
      },
      "why": "This is exactly how hit points, inventory limits, and score counters work in games."
    },
    "challenge": {
      "brief": "Start a `Pack` count at 0, write the `add` method, call it once, and print the count.",
      "successCriteria": [
        "Update `self.count` inside `add()`.",
        "Produce exactly: `1`."
      ],
      "starter": "class Pack:\n    def __init__(self):\n        self.count = 0\n        \n    def add(self):\n        # Increase self.count by 1\n        pass\n\npack = Pack()\npack.add()\nprint(pack.count)",
      "hints": [
        "Inside `add(self):`, replace `pass` with `self.count += 1`.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Change State complete. Your objects are alive and changing."
    }
  },
  {
    "id": 83,
    "title": "Keep Objects Independent",
    "objective": "Prove that two objects built from the same class do not share data.",
    "lesson": {
      "what": "When you build two objects from the same class, they are completely separate. If you change `self.count` on object A, object B is totally unaffected. They have independent state.",
      "symbols": [
        {
          "code": "a = Pack()",
          "meaning": "Creates one new `Pack` object and stores it in `a`."
        },
        {
          "code": "b = Pack()",
          "meaning": "Two entirely separate objects."
        }
      ],
      "example": {
        "code": "class Pack:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\na = Pack()\nb = Pack()\na.add()\nb.add()\nb.add()\nprint(a.count)\nprint(b.count)",
        "stdout": "1\n2",
        "stderr": "",
        "explanation": "Changing both packs a different number of times proves their counts stay independent."
      },
      "why": "If you have 5 enemies, hitting Enemy A should not lower the health of Enemy B."
    },
    "challenge": {
      "brief": "Create two packs `a` and `b`, add to only the first pack, and print their counts.",
      "successCriteria": [
        "Call `.add()` only on `a`.",
        "Produce exactly: `1`, then `0` on the next line."
      ],
      "starter": "class Pack:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count += 1\n\n# Make a and b, update only a, and print both counts.",
      "hints": [
        "Copy the bottom block from the example exactly.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Independent State complete. Your objects stand alone."
    }
  },
  {
    "id": 84,
    "title": "Checkpoint: Quest Pack Class",
    "objective": "Build a class that manages an internal list of items using methods.",
    "lesson": {
      "what": "This checkpoint combines `class`, `__init__`, methods, lists, `.append()`, and `len()`.",
      "symbols": [
        {
          "code": "self.items = []",
          "meaning": "Creates an empty item list that belongs to this one pack object."
        },
        {
          "code": "self.items.append(item)",
          "meaning": "Adds the received item to this pack's list."
        },
        {
          "code": "len(self.items)",
          "meaning": "Counts the items currently stored in this pack."
        }
      ],
      "example": {
        "code": "class QuestPack:\n    def __init__(self):\n        self.items = []\n\n    def add(self, item):\n        self.items.append(item)\n\n    def total(self):\n        return len(self.items)\n\npack = QuestPack()\npack.add(\"map\")\npack.add(\"lamp\")\nprint(pack.total())",
        "stdout": "2",
        "stderr": "",
        "explanation": "The model stores two different items, so total() returns 2."
      },
      "why": "Managing lists inside objects is how real inventories, shopping carts, and databases are built."
    },
    "challenge": {
      "brief": "Build `QuestPack` with an `add(item)` method and a `total()` method. Add `\"rope\"` and print `1`.",
      "successCriteria": [
        "Use `self.items.append(item)` inside the `add` method.",
        "Return `len(self.items)` from the `total` method.",
        "Produce exactly: `1`."
      ],
      "starter": "class QuestPack:\n    def __init__(self):\n        self.items = []\n        \n    def add(self, item):\n        pass\n        \n    def total(self):\n        pass\n\npack = QuestPack()\npack.add(\"rope\")\nprint(pack.total())",
      "hints": [
        "Replace the first `pass` with `self.items.append(item)`.",
        "Replace the second `pass` with `return len(self.items)`.",
        "Compare your code with the worked example one line at a time."
      ],
      "success": "Quest Pack Class complete. You have built a fully functional inventory object."
    }
  },
  {
    "id": 85,
    "title": "Project: Parse Quantities",
    "objective": "Build a function that safely converts text to a number and guarantees it is positive.",
    "lesson": {
      "what": "This starts our final project. We will build it in stages. First, we need a safe parser. It must catch `ValueError` during conversion, AND use an early return if the number is `0` or negative.",
      "symbols": [
        {
          "code": "try / except ValueError",
          "meaning": "Attempts the conversion and returns a safe answer if the text is not a number."
        },
        {
          "code": "if value <= 0:",
          "meaning": "Rejects zero and negative numbers after a successful conversion."
        }
      ],
      "example": {
        "code": "def parse_quantity(text):\n    try:\n        value = int(text)\n    except ValueError:\n        return \"invalid\"\n\n    if value <= 0:\n        return \"invalid\"\n\n    return value\n\nprint(parse_quantity(\"4\"))",
        "stdout": "4",
        "stderr": "",
        "explanation": "The different positive sample passes both safety checks and returns 4."
      },
      "why": "Building large programs requires writing solid, safe utility functions first."
    },
    "challenge": {
      "brief": "Build `parse_quantity(text)` that returns a positive integer or `\"invalid\"`.",
      "successCriteria": [
        "Guard the conversion with `try/except`.",
        "Guard the boundary with `if value <= 0:`.",
        "Produce exactly: `3`."
      ],
      "starter": "def parse_quantity(text):\n    # Convert safely and reject non-positive values.\n    pass\n\nprint(parse_quantity(\"3\"))",
      "hints": [
        "Copy the function body from the example perfectly. It handles conversion and boundary checks separately.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Parse Quantities complete. Step 1 of the final project is secure."
    }
  },
  {
    "id": 86,
    "title": "Project: Build QuestPack",
    "objective": "Add the `QuestPack` class below your parser.",
    "lesson": {
      "what": "In larger scripts, you define your utility functions at the top, and your classes below them.",
      "symbols": [],
      "example": {
        "code": "class QuestPack:\n    def __init__(self):\n        self.items = []\n\n    def add(self, item):\n        self.items.append(item)\n\n    def total(self):\n        return len(self.items)\n\npack = QuestPack()\npack.add(\"map\")\npack.add(\"lamp\")\nprint(pack.total())",
        "stdout": "2",
        "stderr": "",
        "explanation": "This project model uses two different items instead of the learner's one-item test."
      },
      "why": "Organizing code logically helps you assemble large projects."
    },
    "challenge": {
      "brief": "Keep the parser code from the previous level, and add the `QuestPack` class below it. Test it by adding `\"rope\"`.",
      "successCriteria": [
        "Keep the earlier parser code intact.",
        "Add the `QuestPack` class.",
        "Produce exactly: `1`."
      ],
      "starter": "def parse_quantity(text):\n    try:\n        value = int(text)\n    except ValueError:\n        return \"invalid\"\n    if value <= 0:\n        return \"invalid\"\n    return value\n\n# Add the QuestPack class and test it below.",
      "hints": [
        "Copy the `QuestPack` class and test code exactly from Level 84 or the example above.",
        "Compare your code with the worked example one line at a time.",
        "Run the program and compare every output line with the example."
      ],
      "success": "Build QuestPack complete. Step 2 of the final project is ready."
    }
  },
  {
    "id": 87,
    "title": "Project: Load Entries",
    "objective": "Build a loader function that processes messy text lines and adds them to a `QuestPack`.",
    "lesson": {
      "what": "Our loader needs to loop through lines, `.strip()` them, and use an `if` statement to skip empty blank lines. If a line has text, it gets added to the `pack`.",
      "symbols": [
        {
          "code": "value = line.strip()",
          "meaning": "Removes surrounding spaces and line endings, then stores the cleaned text."
        },
        {
          "code": "if value:",
          "meaning": "In Python, an empty string `\"\"` evaluates to `False`. A string with text is `True`."
        }
      ],
      "example": {
        "code": "def load_entries(lines, pack):\n    for line in lines:\n        value = line.strip()\n        if value:\n            pack.append(value)\n\nentries = []\nload_entries([\"north\\n\", \"\", \"east\\n\"], entries)\nprint(len(entries))",
        "stdout": "2",
        "stderr": "",
        "explanation": "A plain list demonstrates cleaning and skipping blank lines without copying the QuestPack project solution."
      },
      "why": "Real data has blank lines. Your logic must filter them out."
    },
    "challenge": {
      "brief": "Add the `load_entries(lines, pack)` function to your project code. Test it with the list `[\"rope\\n\", \"\", \"map\\n\"]`.",
      "successCriteria": [
        "Keep your class code.",
        "Add `load_entries`.",
        "Produce exactly: `2`."
      ],
      "starter": "class QuestPack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n    def total(self):\n        return len(self.items)\n\n# Add load_entries function here.\n\n# Test it here.",
      "hints": [
        "Write `def load_entries(lines, pack):` above or below the class.",
        "Use `for line in lines:` and `value = line.strip()`.",
        "Check `if value:` before doing `pack.add(value)`. Replicate the test from the example exactly."
      ],
      "success": "Load Entries complete. Step 3 of the final project handles messy data."
    }
  },
  {
    "id": 88,
    "title": "Project: Save a Report",
    "objective": "Write a formatted final report to a text file and print it to the screen.",
    "lesson": {
      "what": "For the final stage, we will write a specific string to a file using `with open` and `\\n`, and print the exact same string to the screen without the `\\n`.",
      "symbols": [
        {
          "code": "with open(\"report.txt\", \"w\")",
          "meaning": "Opens `report.txt` for writing and gives the open file the name `file`."
        },
        {
          "code": "file.write()",
          "meaning": "Puts the text you provide into the open file."
        }
      ],
      "example": {
        "code": "with open(\"summary.txt\", \"w\") as file:\n    file.write(\"Stops: 3\\n\")\nprint(\"Stops: 3\")",
        "stdout": "Stops: 3",
        "stderr": "",
        "explanation": "The model writes a different report filename, label, and value."
      },
      "why": "Generating output is the final goal of most data processing programs."
    },
    "challenge": {
      "brief": "Write the string `\"Items: 2\\n\"` to `report.txt`, and print `\"Items: 2\"` to the screen.",
      "successCriteria": [
        "Use `with open`.",
        "Produce exactly: `Items: 2`."
      ],
      "starter": "# Write the report to a file and print it.",
      "hints": [
        "This level just tests the output stage.",
        "Use `with open(\"report.txt\", \"w\") as file:`",
        "`file.write(\"Items: 2\\n\")` Unindent, then `print(\"Items: 2\")`."
      ],
      "success": "Save a Report complete. Output generation is ready."
    }
  },
  {
    "id": 89,
    "title": "Final Checkpoint: Quest Pack Tracker",
    "objective": "Combine everything! Parse quantities, load items into a QuestPack, and write the final report.",
    "lesson": {
      "what": "Now you will connect the parser, the class, and the file writer so they work as one program. Programmers call this \"orchestration\": small working pieces are joined in a deliberate order.",
      "symbols": [],
      "example": {
        "code": "def label_count(count):\n    return f\"Stops: {count}\"\n\nstops = [\"Pine\"]\nsummary = label_count(len(stops))\nwith open(\"summary.txt\", \"w\") as file:\n    file.write(f\"{summary}\\n\")\nprint(summary)",
        "stdout": "Stops: 1",
        "stderr": "",
        "explanation": "This smaller orchestration model connects a function, collection, and file without revealing the final tracker solution."
      },
      "why": "You have now built a complete software pipeline from scratch."
    },
    "challenge": {
      "brief": "Combine the parser, `QuestPack` class, and report writer so the tracker calculates the total and prints `\"Items: 2\"`.",
      "successCriteria": [
        "Include the `parse_quantity` function.",
        "Include the `QuestPack` class.",
        "Create a `pack`, add `\"rope\"` and `\"map\"`.",
        "Open `report.txt` for writing and write `Items: {pack.total()}\\n`.",
        "Print `Items: {pack.total()}`.",
        "Produce exactly: `Items: 2`."
      ],
      "starter": "# 1. Paste parse_quantity here.\n\n# 2. Paste QuestPack class here.\n\n# 3. Create pack, add items, write to file, and print total.",
      "hints": [
        "Copy the pieces carefully from previous levels.",
        "Make sure indentation is exactly 4 spaces everywhere.",
        "Use `f\"Items: {pack.total()}\\n\"` inside `file.write()`."
      ],
      "success": "Final Checkpoint: Quest Pack Tracker complete! You have completed the Python foundations trail and built a full data pipeline. Congratulations!"
    }
  },
  {
    "id": 90,
    "title": "Split a Delimited Record",
    "objective": "Turn one comma-delimited text record into separate fields with `split(\",\")`.",
    "lesson": {
      "what": "Think of the separator as a cut mark inside a piece of text. `text.split(separator)` cuts at each matching mark and returns the surrounding pieces as a list.\n\nThe separator is not kept, and the original text does not change. For example, splitting `\"north|4\"` at `\"|\"` makes `[\"north\", \"4\"]`.",
      "symbols": [
        {
          "code": "text.split(\",\")",
          "meaning": "make a list by cutting text at every comma."
        },
        {
          "code": "fields[0]",
          "meaning": "read the first field from the resulting list."
        }
      ],
      "example": {
        "code": "row = \"River|4\"\nparts = row.split(\"|\")\nprint(parts[0])\nprint(parts[1])",
        "stdout": "River\n4",
        "stderr": "",
        "explanation": "The vertical bar is the boundary, so it disappears while the two surrounding\npieces keep their order."
      },
      "why": "Real data often arrives as one line that must be separated\nbefore each field can be cleaned or converted."
    },
    "challenge": {
      "brief": "Split `\"Pine,7\"` at its comma. Print `Pine`, then print `7`.",
      "successCriteria": [
        "Store `\"Pine,7\"` in `record`.",
        "Call `record.split(\",\")` exactly once.",
        "Print the first and second fields in order.",
        "Produce exactly `Pine` and `7` on separate lines."
      ],
      "starter": "record = \"Pine,7\"\n# Split record at the comma, then print both fields.",
      "hints": [
        "The separator argument is the quoted comma `\",\"`.",
        "Save the returned list in a name such as `fields`.",
        "List positions start at 0, so the two positions are 0 and 1."
      ],
      "success": "Split a Delimited Record complete! One packed line is now two usable fields."
    }
  },
  {
    "id": 91,
    "title": "Clean Fields After Splitting",
    "objective": "Remove unwanted surrounding spaces from fields after splitting a record.",
    "lesson": {
      "what": "Splitting finds boundaries, but it does not clean the pieces. Call `strip()` on\neach selected field after `split()` so spaces around a value do not become part\nof the data.",
      "symbols": [
        {
          "code": "fields[0].strip()",
          "meaning": "select one field, then return a cleaned copy."
        }
      ],
      "example": {
        "code": "row = \" River | 4 \"\nparts = row.split(\"|\")\nprint(parts[0].strip())\nprint(parts[1].strip())",
        "stdout": "River\n4",
        "stderr": "",
        "explanation": "The split happens first; each `strip()` then removes spaces at the ends."
      },
      "why": "Human-authored data commonly contains inconsistent spaces."
    },
    "challenge": {
      "brief": "Split `\" Pine , 7 \"`, clean both fields, and print `Pine` then `7`.",
      "successCriteria": [
        "Split the record at its comma.",
        "Call `strip()` on both selected fields.",
        "Produce exactly `Pine` and `7` on separate lines."
      ],
      "starter": "record = \" Pine , 7 \"\n# Split the record and strip each field before printing.",
      "hints": [
        "Save `record.split(\",\")` before cleaning.",
        "Clean `fields[0]` and `fields[1]` separately.",
        "Print the cleaned names, not the original padded text."
      ],
      "success": "Clean Fields After Splitting complete! Your fields are ready for real work."
    }
  },
  {
    "id": 92,
    "title": "Convert a Numeric Field Safely",
    "objective": "Convert a text field to an integer without letting invalid text stop the program.",
    "lesson": {
      "what": "A field produced by `split()` is still text. A small conversion function can\ntry `int(field)` and return a predictable fallback when `ValueError` occurs.",
      "symbols": [
        {
          "code": "return int(field)",
          "meaning": "convert and send back a valid number."
        },
        {
          "code": "except ValueError:",
          "meaning": "handle text that cannot become an integer."
        }
      ],
      "example": {
        "code": "def safe_number(field):\n    try:\n        return int(field)\n    except ValueError:\n        return -1\n\nprint(safe_number(\"4\"))",
        "stdout": "4",
        "stderr": "",
        "explanation": "The valid text converts in the `try` block, so the fallback is not used."
      },
      "why": "An automation should handle one bad field instead of\ncrashing halfway through a batch."
    },
    "challenge": {
      "brief": "Define `safe_score(field)` to return an integer or `0`, then print the result for `\"7\"`.",
      "successCriteria": [
        "Define `safe_score` with one parameter.",
        "Keep `int(field)` inside `try`.",
        "Return `0` from `except ValueError`.",
        "Produce exactly `7`."
      ],
      "starter": "def safe_score(field):\n    return 0\n\nprint(safe_score(\"7\"))",
      "hints": [
        "Both branches should use `return`.",
        "The conversion belongs inside the `try` block.",
        "The exception name is `ValueError`."
      ],
      "success": "Convert a Numeric Field Safely complete! Bad text can no longer stop the batch."
    }
  },
  {
    "id": 93,
    "title": "Skip Invalid Records",
    "objective": "Use a safe conversion result to include valid records and ignore invalid ones.",
    "lesson": {
      "what": "Filtering means keeping only values that meet a rule. Convert each field, then\nput the accumulator update inside `if value > 0:` so the fallback is skipped.",
      "symbols": [
        {
          "code": "if value > 0:",
          "meaning": "open the path only for a valid positive value."
        }
      ],
      "example": {
        "code": "values = [3, 0, 5]\ntotal = 0\nfor value in values:\n    if value > 0:\n        total += value\nprint(total)",
        "stdout": "8",
        "stderr": "",
        "explanation": "The zero does not enter the indented update."
      },
      "why": "Automated summaries should be based on accepted records,\nnot error placeholders."
    },
    "challenge": {
      "brief": "Safely convert `\"7\"`, `\"bad\"`, and `\"4\"`, add only positive values, and print `11`.",
      "successCriteria": [
        "Visit every field with a loop.",
        "Call the safe converter for each field.",
        "Update the total only when the result is positive.",
        "Produce exactly `11`."
      ],
      "starter": "fields = [\"7\", \"bad\", \"4\"]\ntotal = 0\n# Reuse safe_score, skip invalid values, and print the total.",
      "hints": [
        "Define or reuse `safe_score` before the loop.",
        "Store each conversion result in `value`.",
        "Indent `total += value` under the `if`."
      ],
      "success": "Skip Invalid Records complete! Your summary now excludes unusable data."
    }
  },
  {
    "id": 94,
    "title": "Collect Clean Values",
    "objective": "Build separate lists of cleaned names and converted scores from text records.",
    "lesson": {
      "what": "One loop can turn every raw record into clean, useful values. On each turn, split the record once, clean both fields, convert the number, and append the results to the matching lists.\n\nProgrammers call this a \"transformation\" because the data changes from a raw form into a form the next step can use.",
      "symbols": [
        {
          "code": "names.append(...)",
          "meaning": "add one cleaned name to the output list."
        }
      ],
      "example": {
        "code": "rows = [\" North | 3 \", \" East | 5 \"]\ndirections = []\nfor row in rows:\n    parts = row.split(\"|\")\n    directions.append(parts[0].strip())\nprint(directions)",
        "stdout": "['North', 'East']",
        "stderr": "",
        "explanation": "Each raw row contributes one clean direction."
      },
      "why": "Separating raw input from clean values makes later summaries\neasier to reason about."
    },
    "challenge": {
      "brief": "Transform two name-score records into `['Pine', 'River']` and `[7, 4]`.",
      "successCriteria": [
        "Loop over both records.",
        "Split each record once.",
        "Strip both selected fields.",
        "Convert the score with `int()` before appending.",
        "Print the two exact lists."
      ],
      "starter": "records = [\" Pine , 7 \", \" River , 4 \"]\nnames = []\nscores = []\n# Split, clean, and append each record.\nprint(names)\nprint(scores)",
      "hints": [
        "Create `fields` inside the loop.",
        "Append the cleaned name to `names`.",
        "Append `int(fields[1].strip())` to `scores`."
      ],
      "success": "Collect Clean Values complete! Raw records have become dependable lists."
    }
  },
  {
    "id": 95,
    "title": "Summarize Count and Total",
    "objective": "Track how many clean values were processed and their combined total.",
    "lesson": {
      "what": "Two accumulators can change during the same loop. `count` increases by one for\nevery accepted score, while `total` increases by the score itself.",
      "symbols": [
        {
          "code": "count += 1",
          "meaning": "record one processed value."
        },
        {
          "code": "total += score",
          "meaning": "add the current value to the running total."
        }
      ],
      "example": {
        "code": "distances = [2, 3]\ncount = 0\ntotal = 0\nfor distance in distances:\n    count += 1\n    total += distance\nprint(count)\nprint(total)",
        "stdout": "2\n5",
        "stderr": "",
        "explanation": "Both accumulators update once per loop visit, but by different amounts."
      },
      "why": "Count and total are the foundation for many data summaries."
    },
    "challenge": {
      "brief": "Summarize `[7, 4, 9]` and print `Count: 3` then `Total: 20`.",
      "successCriteria": [
        "Start both accumulators at 0.",
        "Update both inside one loop.",
        "Print the labelled count and total exactly."
      ],
      "starter": "scores = [7, 4, 9]\ncount = 0\ntotal = 0\n# Update both summaries in one loop, then print them.",
      "hints": [
        "Visit each value in `scores`.",
        "Add 1 to count on every visit.",
        "Add the current score to total on every visit."
      ],
      "success": "Summarize Count and Total complete! You can measure a clean data set."
    }
  },
  {
    "id": 96,
    "title": "Calculate a Safe Average",
    "objective": "Calculate an average while safely handling an empty data set.",
    "lesson": {
      "what": "Average is `total / count`, but division by zero fails. A guard clause returns\n`0` when the count is zero before Python reaches the division.",
      "symbols": [
        {
          "code": "if count == 0:",
          "meaning": "detect the empty-data boundary."
        },
        {
          "code": "total / count",
          "meaning": "calculate the average after the guard."
        }
      ],
      "example": {
        "code": "def average_or_zero(total, count):\n    if count == 0:\n        return 0\n    return total / count\n\nprint(average_or_zero(12, 3))",
        "stdout": "4.0",
        "stderr": "",
        "explanation": "The nonzero count reaches the division path."
      },
      "why": "Automations must also behave predictably when there is no data."
    },
    "challenge": {
      "brief": "Define `safe_average(total, count)` and print `5.0` for total 20 and count 4.",
      "successCriteria": [
        "Define a two-parameter function.",
        "Return `0` when count equals zero.",
        "Otherwise return `total / count`.",
        "Produce exactly `5.0`."
      ],
      "starter": "def safe_average(total, count):\n    return 0\n\nprint(safe_average(20, 4))",
      "hints": [
        "Put the zero check first.",
        "Indent the fallback return under the `if`.",
        "Keep the division in a separate final return."
      ],
      "success": "Calculate a Safe Average complete! Empty and non-empty summaries are both safe."
    }
  },
  {
    "id": 97,
    "title": "Build a Summary Record",
    "objective": "Store related summary values together in a dictionary.",
    "lesson": {
      "what": "A summary dictionary labels each derived value. The labels make the report\nself-describing and let later code retrieve values by meaning instead of position.",
      "symbols": [
        {
          "code": "{\"count\": 3}",
          "meaning": "store a summary value under a meaningful key."
        }
      ],
      "example": {
        "code": "summary = {\"stops\": 2, \"distance\": 5}\nfor key, value in summary.items():\n    print(f\"{key}: {value}\")",
        "stdout": "stops: 2\ndistance: 5",
        "stderr": "",
        "explanation": "The loop visits each labelled result in insertion order."
      },
      "why": "Named summary fields are easier to format, inspect, and extend."
    },
    "challenge": {
      "brief": "Build and print a summary with count 3, total 18, and average 6.",
      "successCriteria": [
        "Create one dictionary with the three required keys.",
        "Use `summary.items()` to visit key-value pairs.",
        "Produce the exact three labelled lines."
      ],
      "starter": "summary = {}\n# Add count 3, total 18, and average 6, then print every pair.",
      "hints": [
        "Put quoted keys before each colon.",
        "Keep the keys in count, total, average order.",
        "Unpack `key, value` from `summary.items()`."
      ],
      "success": "Build a Summary Record complete! Your metrics now carry their own labels."
    }
  },
  {
    "id": 98,
    "title": "Format a Text Report",
    "objective": "Turn a summary dictionary into one deterministic multi-line string.",
    "lesson": {
      "what": "A formatting function keeps presentation separate from calculation. It reads\nthe summary keys and returns one string with `\\n` between report lines.",
      "symbols": [
        {
          "code": "\\n",
          "meaning": "place the next part of a string on a new line."
        },
        {
          "code": "summary[\"count\"]",
          "meaning": "retrieve a labelled metric for formatting."
        }
      ],
      "example": {
        "code": "def route_report(summary):\n    return f\"Stops: {summary['stops']}\\nMiles: {summary['miles']}\"\n\nprint(route_report({\"stops\": 2, \"miles\": 5}))",
        "stdout": "Stops: 2\nMiles: 5",
        "stderr": "",
        "explanation": "The function returns the report; the caller decides to print it."
      },
      "why": "The same returned report can be printed, saved, or tested."
    },
    "challenge": {
      "brief": "Define `format_report(summary)` and print count 3, total 18, and average 6.",
      "successCriteria": [
        "Define `format_report` with one parameter.",
        "Return one string containing all three labelled values.",
        "Put `\\n` between the lines.",
        "Produce the exact three-line report."
      ],
      "starter": "def format_report(summary):\n    return \"\"\n\nsummary = {\"count\": 3, \"total\": 18, \"average\": 6}\nprint(format_report(summary))",
      "hints": [
        "Use an f-string so dictionary values enter the report.",
        "Retrieve each value with its quoted key.",
        "Return the string instead of printing inside the function."
      ],
      "success": "Format a Text Report complete! One summary can now travel to any destination."
    }
  },
  {
    "id": 99,
    "title": "Project: Automate a Data Report",
    "objective": "Read score lines, calculate count and total, then write and print one report.",
    "lesson": {
      "what": "Think of an automation pipeline as an assembly line for data. Each stage has one job, and its result moves to the next stage.\n\nHere the stages are source, transform, and destination: read each line, clean and convert it, update the summary, format one report, then send that same report to a file and the console.",
      "symbols": [
        {
          "code": "with open(...):",
          "meaning": "bound one file stage safely."
        }
      ],
      "example": {
        "code": "with open(\"distances.txt\", \"w\") as file:\n    file.write(\"2\\n3\\n\")\n\ntotal = 0\nwith open(\"distances.txt\") as file:\n    for line in file:\n        total += int(line.strip())\n\nprint(f\"Distance: {total}\")",
        "stdout": "Distance: 5",
        "stderr": "",
        "explanation": "The program reads `2` and `3` from the file, converts both lines to numbers, adds them to `5`, and prints one distance report."
      },
      "why": "Keeping stages explicit makes an automation easier to test\nand repair."
    },
    "challenge": {
      "brief": "Read three scores, calculate count 3 and total 18, save `report.txt`, and print the same report.",
      "successCriteria": [
        "Read score lines with a `with` block and loop.",
        "Strip and convert every score line.",
        "Calculate count and total.",
        "Write the report with a separate `with` block.",
        "Print exactly `Count: 3` and `Total: 18`."
      ],
      "starter": "# Build the scores.txt -> summary -> report.txt automation pipeline.",
      "hints": [
        "Create deterministic score data before reading it.",
        "Update count and total inside the read loop.",
        "Store the formatted report before writing and printing it."
      ],
      "success": "Automate a Data Report complete! Your first full data pipeline runs end to end."
    }
  },
  {
    "id": 100,
    "title": "Final Checkpoint: Trail Report Automation",
    "objective": "Combine safe calculation, summary formatting, and file output in one final automation.",
    "lesson": {
      "what": "The final checkpoint connects small pieces, each with one clear job. The average function handles its boundary, the loop calculates the summary, and the last stage writes the same report the learner can inspect.\n\nJoining those working pieces in a deliberate order is called \"orchestration.\"",
      "symbols": [
        {
          "code": "report = ...",
          "meaning": "keep one authoritative report value for every destination."
        }
      ],
      "example": {
        "code": "def safe_average(total, count):\n    if count == 0:\n        return 0\n    return total / count\n\nvalues = [2, 4]\ntotal = 0\nfor value in values:\n    total += value\nprint(f\"Average: {safe_average(total, len(values))}\")",
        "stdout": "Average: 3.0",
        "stderr": "",
        "explanation": "The loop adds `2` and `4` to make `6`; `len(values)` supplies the count `2`; and `safe_average` returns `3.0` without writing the checkpoint report."
      },
      "why": "Reliable automation comes from understandable pieces joined\nin a deliberate order."
    },
    "challenge": {
      "brief": "Finish the Trail report automation so it prints and saves count 3, total 18, and average 6.0.",
      "successCriteria": [
        "Define and use `safe_average`.",
        "Calculate the total from `[5, 6, 7]`.",
        "Build one report containing count, total, and average.",
        "Write that report to `trail-report.txt`.",
        "Print the identical report.",
        "Produce exactly the required three lines."
      ],
      "starter": "# Keep the Level 99 pipeline and add the safe average stage.",
      "hints": [
        "Calculate the average after the total loop.",
        "Use `len(scores)` for the count.",
        "Write and print the same `report` name."
      ],
      "success": "Trail Report Automation complete! You finished 100 Trailcraft levels and built a dependable local automation pipeline."
    }
  }
]);
