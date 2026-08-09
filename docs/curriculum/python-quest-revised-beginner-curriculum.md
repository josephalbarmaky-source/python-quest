# Python Quest — Revised Beginner Curriculum

## Level 1: Show Your First Text

**Unit 1 · lesson · 6 minutes**

### Objective

Tell Python to show one short piece of text on the screen.

### Teaching

Think of `print()` as a small megaphone: it makes one value visible on the screen. Put the value you want to show inside the parentheses.

Exact text is called a "string" in Python. Wrap a string in matching quote marks, like `"this"`, so Python knows where the text starts and ends.

**Why it matters:** Showing a result lets you see exactly what your code asked Python to do. This is how your program talks to you.

### Symbols

- `print` — The instruction that tells Python to show a result.
- `(` — Starts the space where you put what you want to show.
- `"text"` — Matching quotes that hold the text.
- `)` — Closes the `print` instruction.

### Example

```python
print("Trail ready")
```

**Output:**

```text
Trail ready
```

Python shows the exact text between the matching quotes, without showing the quotes themselves.

### Learner challenge

Use `print()` to show exactly `Hello, Python!` on one line.

### Success criteria

- Use `print()`.
- Put `Hello, Python!` between matching quotes.
- Show no extra text.

### Starter code

```python
print("change me")
```

### Hints

- Keep `print` and the parentheses exactly as they are.
- Put the sentence inside matching quotes.
- Change the text to read exactly: `print("Hello, Python!")`

### Completion message

Signal received. Your first Python message is live!

---

## Level 2: Read a Small Script

**Unit 1 · lesson · 6 minutes**

### Objective

Read code from top to bottom and add a note for a human to read.

### Teaching

Python reads and runs normal instructions from top to bottom, one line at a time. 

However, if a line starts with the `#` symbol, Python ignores it completely. This is called a "comment" or a note. It is meant only for humans to read.

**Why it matters:** Notes make a small script easier for you and others to understand later, without affecting how the program runs.

### Symbols

- `#` — Starts a note that Python will skip.
- `new line` — Pressing Enter moves Python to the next instruction.

### Example

```python
# Get ready
print("Pack boots")
```

**Output:**

```text
Pack boots
```

Python skips the note, then moves to the next line and runs it.

### Learner challenge

Write a note on the first line, then print `Ready` on the line below it.

### Success criteria

- Put a note starting with `#` on its own line.
- Print exactly `Ready` on the next line.

### Starter code

```python
# Add your note above the next line.
print("change me")
```

### Hints

- Make sure your note starts with `#`.
- Keep `print()` on its own line below the note.
- Change the text inside the quotes to `"Ready"`.

### Completion message

You can now read code in the order Python follows it.

---

## Level 3: Print a Number

**Unit 1 · lesson · 6 minutes**

### Objective

Show a number without turning it into text.

### Teaching

A number can go directly inside `print()` without quotes. If you put quotes around a number (like `"7"`), Python treats it as text, not a math number. 

**Why it matters:** Numbers must be treated as numbers so you can use them for calculations in later missions.

### Symbols

- `7` — A number value.
- `no quotes` — Keeps the value as a math number instead of text.

### Example

```python
print(7)
```

**Output:**

```text
7
```

The number is printed directly, without any quotes.

### Learner challenge

Use `print()` to show the number `12` without quotes.

### Success criteria

- Use `print()`.
- Put `12` inside the parentheses.
- Do not use quotes around `12`.

### Starter code

```python
print(0)
```

### Hints

- Replace `0` with `12`.
- Remember, numbers do not need quotes.
- Try `print(12)`.

### Completion message

Number found. Python can now work with a value you can calculate.

---

## Level 4: Add and Subtract

**Unit 1 · lesson · 6 minutes**

### Objective

Let Python calculate math using plus and minus.

### Teaching

You can use `+` to add numbers and `-` to subtract one number from another. Python works out the math problem *before* `print()` shows the final result.

**Why it matters:** Python is a powerful calculator. Having the computer do the math saves you from working out every total by hand.

### Symbols

- `+` — Adds two values together.
- `-` — Subtracts the value on the right.

### Example

```python
print(9 - 4 + 2)
```

**Output:**

```text
7
```

Python calculates the math problem first (9 - 4 is 5, plus 2 is 7), then shows the final result.

### Learner challenge

Use `+` and `-` in one `print()` instruction to calculate and show `10`.

### Success criteria

- Use both `+` and `-` inside the parentheses.
- Let Python calculate `10`.
- Show exactly `10`.

### Starter code

```python
print(0 + 0 - 0)
```

### Hints

- Start with a number larger than 10.
- Subtract a small amount, then add another amount.
- For example, `12 - 3 + 1` makes `10`.

### Completion message

Your first calculation is on the trail map.

---

## Level 5: Multiply and Group

**Unit 1 · lesson · 6 minutes**

### Objective

Multiply, divide, and use parentheses to make the calculation order clear.

### Teaching

In Python, `*` multiplies and `/` divides. 

Python normally multiplies and divides *before* adding or subtracting. If you want addition to happen first, put parentheses `( )` around that part of the math problem.

**Why it matters:** Grouping makes longer calculations behave exactly how you want them to.

### Symbols

- `*` — Multiplies values.
- `/` — Divides one value by another.
- `( )` — Groups the part Python should work out first.

### Example

```python
print((8 + 4) / 2)
```

**Output:**

```text
6.0
```

Because of the inner parentheses, Python adds 8 + 4 first, then divides by 2.

### Learner challenge

Use multiplication and grouping inside `print()` to calculate and show exactly `18`.

### Success criteria

- Use `*` to multiply.
- Use inner parentheses `( )` to group a part of the math.
- Let Python calculate `18`.

### Starter code

```python
print((0 + 0) * 0)
```

### Hints

- Think of two numbers that multiply to make 18 (like 6 times 3).
- Use parentheses to add two smaller numbers together to make the 6.
- For example, `print((4 + 2) * 3)` makes `18`.

### Completion message

Your calculation tools are ready for camp work.

---

## Level 6: Checkpoint: Camp Supply Sign

**Unit 1 · checkpoint · 15 minutes**

### Objective

Make a clear camp sign using the skills you have learned.

### Teaching

This checkpoint combines small tools you already practiced: printing text, printing calculations, and making notes. There are no new ideas here.

**Why it matters:** Combining familiar pieces is how a program becomes useful.

### Symbols
- `#` — Starts a note that Python skips when it runs your program.
- `print()` — Shows a value or message on the screen.
- `+`, `-`, `*`, `/` — Add, subtract, multiply, or divide numbers inside a calculation.

### Example

```python
# Camp sign
print("Water: 12")
print((3 + 1) * 2)
```

**Output:**

```text
Water: 12
8
```

A note and two print lines make a readable sign.

### Learner challenge

Make a two-line Camp Supplies sign. First show `Camp Supplies`. On the next line, let Python calculate and show `14` using `+`, `-`, or `*`.

### Success criteria

- Print exact text `Camp Supplies` on the first line.
- Use a math calculation for `14` on the second line.
- Keep your sign to exactly two printed lines.

### Starter code

```python
# Write your camp supply sign below.

```

### Hints

- Start with one `print()` line for the title (remember quotes for text!).
- On the next line, use another `print()` for a math problem, not just `print(14)`.
- Try `7 * 2` inside the second `print()`.

### Completion message

First Signal badge earned. Your camp sign is ready.

---

## Level 7: Name and Update a Value

**Unit 2 · lesson · 6 minutes**

### Objective

Store a value, use it, then update the same name.

### Teaching

Think of a variable as a labeled box. `=` puts a value in the box. Using `=` with the same label later replaces what is inside.

**Why it matters:** Names let a program remember a value and update it when something changes.

### Symbols

- `direction` — The name you choose for the variable.
- `=` — Stores the value on the right under the name on the left.

### Example

```python
direction = "east"
print(direction)
direction = "west"
print(direction)
```

**Output:**

```text
east
west
```

The first print reads `"east"`. The second assignment replaces it with `"west"`, so the next print shows the new value.

### Learner challenge

Store and print `"north"`, update `direction` to `"south"`, then print it again.

### Success criteria

- Store `"north"` in `direction` and print the variable.
- Update `direction` to `"south"`.
- Print `direction` again so `south` appears second.

### Starter code

```python
direction = "north"
print(direction)
# Change direction, then print it again.
```

### Hints

- Add `direction = "south"` after the first print.
- Use the same variable name on both print lines.
- Your output needs `north`, then `south`.

### Completion message

You can name a value and update it when the trail changes.

---

## Level 8: Inspect and Convert Values

**Unit 2 · lesson · 6 minutes**

### Objective

Use `type()` to inspect a value and `str()` to make text from it.

### Teaching

Every value has a kind. `type(value)` shows that kind. `str(value)` makes a text version without changing the original value.

**Why it matters:** A value's kind tells you what it can do, and a text version can fit into labels and messages.

### Symbols

- `type(value)` — Shows what kind of value it is.
- `str(value)` — Makes a text version of a value.

### Example

```python
steps = 4
print(type(steps))
text_steps = str(steps)
print(text_steps)
```

**Output:**

```text
<class 'int'>
4
```

`type()` reports an integer, and `str()` makes the printable text `4`.

### Learner challenge

Show the kind of `score`, convert it to text, then print that text.

### Success criteria

- Use `type(score)` in the first print.
- Use `str(score)` when storing `text_score`.
- Print `text_score` on the second line.

### Starter code

```python
score = 7
print(type(score))
text_score = score
print(text_score)
```

### Hints

- Keep `score` as the number `7`.
- Wrap `score` with `str(...)`.
- Only the `text_score` assignment needs changing.

### Completion message

You can inspect a value and make a text copy.

---

## Level 9: Place One Value in Text

**Unit 2 · lesson · 6 minutes**

### Objective

Use an f-string to insert a stored value directly inside a sentence.

### Teaching

An f-string lets you place a saved value inside a message. Start the quoted text with `f`, then put the variable's name inside curly braces `{ }` where its value should appear.

The full name is "formatted string," but Python programmers usually say "f-string."

**Why it matters:** A message can stay easy to read while its values change automatically.

### Symbols

- `f` — Turns the quoted text into an f-string.
- `" "` — The surrounding quotes hold the message.
- `{` — Starts a place to insert a value.
- `}` — Ends that place.
- `{name}` — The stored variable inside the braces.

### Example

```python
name = "Ari"
print("Guide: name")
print(f"Guide: {name}")
```

**Output:**

```text
Guide: name
Guide: Ari
```

Without the `f`, the word `name` is just ordinary text. With `f` and `{ }`, Python inserts the stored value `"Ari"`.

### Learner challenge

Store `"Mira"` in `name` and print `Guide: Mira` with one f-string.

### Success criteria

- Put `f` right before the opening quote.
- Use quotes around the message.
- Put `{` and `}` around `name` inside the text.
- Print exactly `Guide: Mira`.

### Starter code

```python
name = "Mira"
print("Guide: name")
```

### Hints

- Add `f` right before the first quote: `f"Guide...`
- Replace the word `name` with `{name}`.
- Your print should look like: `print(f"Guide: {name}")`.

### Completion message

Your message now uses its stored value smoothly.

---

## Level 10: Change Letter Case

**Unit 2 · lesson · 6 minutes**

### Objective

Make uppercase and lowercase versions of stored text.

### Teaching

`.upper()` makes a new all-capitals version of text. `.lower()` makes a new lowercase version. The original text stays unchanged.

**Why it matters:** Consistent letter case helps clean labels, compare replies, or make a short signal stand out.

### Symbols

- `text.upper()` — Makes an uppercase copy.
- `text.lower()` — Makes a lowercase copy.

### Example

```python
signal = "Trail Ready"
print(signal.upper())
print(signal.lower())
```

**Output:**

```text
TRAIL READY
trail ready
```

Each method makes a changed copy while `signal` keeps its mixed-case text.

### Learner challenge

Print `TRAIL READY`, then `trail ready`, from the stored `signal`.

### Success criteria

- Call `signal.upper()` for the first print.
- Call `signal.lower()` for the second print.
- Keep the original mixed-case signal stored once.

### Starter code

```python
signal = "Trail Ready"
print(signal)
print(signal)
```

### Hints

- A text method goes after the name and a dot.
- `upper` and `lower` use empty parentheses.
- Change only what is inside each `print()`.

### Completion message

You can make consistent uppercase and lowercase text.

---

## Level 11: Ask for Text

**Unit 2 · lesson · 6 minutes**

### Objective

Ask a human for text and store their reply.

### Teaching

The `input()` instruction pauses your program and waits for a person to type something and press Enter. It then gives your program the exact text they typed. You can store that reply in a variable.

**Why it matters:** Input lets one program respond differently depending on who is using it.

### Symbols

- `input()` — Pauses and asks for typed text.
- `name =` — Stores the typed reply into the variable `name`.

### Example

```python
# Imagine the user types "Ari"
name = input()
print(f"Hello, {name}")
```

**Output:**

```text
Hello, Ari
```

The typed reply becomes the value stored in the `name` variable.

### Learner challenge

Use `input()` to ask for a name, then print `Hello, ` followed by whatever name they typed.

### Success criteria

- Use `input()` once.
- Store the reply in a variable called `name`.
- Use `name` in an f-string greeting.

### Starter code

```python
name = input()
print("change me")
```

### Hints

- Keep `name = input()`.
- Put `name` inside curly braces in your f-string.
- The message should be `print(f"Hello, {name}")`.

### Completion message

Your program can now greet a real person.

---

## Level 12: Checkpoint: Welcome Card

**Unit 2 · checkpoint · 15 minutes**

### Objective

Ask for a name using input and make a formatted welcome card.

### Teaching

This checkpoint combines variables, f-strings, and `input()` that you have already practiced.

**Why it matters:** A program feels personal and useful when it takes user input and formats it nicely.

### Symbols
- `input()` — Pauses the program and gives back the text a person types.
- `=` — Stores the value on the right under the name on the left.
- `f"text {variable}"` — The `f` lets braces insert a stored value into a message.

### Example

```python
name = input()
role = "navigator"
camp = "Pine"
print(f"{name} is the {role} at {camp}")
```

**Output (if user types Mira):**

```text
Mira is the navigator at Pine
```

### Learner challenge

Ask for a name. Store `"navigator"` in `role` and `"Pine"` in `camp`. Print `NAME is the navigator at Pine` with one f-string (where NAME is the typed input).

### Success criteria

- Read one name with `input()`.
- Store the `role` and `camp` variables.
- Use one f-string with all three variables inside curly braces.

### Starter code

```python
name = input()
role = "navigator"
camp = "Pine"
print("change me")
```

### Hints

- Do not type `"Mira"` into your final message, because the user might type a different name!
- Use `{name}`, `{role}`, and `{camp}` in your f-string.
- Keep the plain words `is the` and `at` inside the quotes.

### Completion message

Message Maker badge earned. Your welcome card is ready to accept any visitor.

---

## Level 13: Turn Text into a Number

**Unit 3 · lesson · 6 minutes**

### Objective

Convert text into a math number before using it.

### Teaching

`input()` always gives you text (a string), even if a person types digits like "7". Python cannot do math on text. 

The `int()` instruction (short for integer) turns whole-number text into a real math number Python can use.

**Why it matters:** A number must be a real math number before you can compare it or calculate with it.

### Symbols

- `int()` — Converts text into a whole number.
- `input()` — Reads the typed text.
- `int(input())` — Reads text and immediately turns it into a number.

### Example

```python
steps = int(input())
print(steps + 1)
```

**Output (if user types 7):**

```text
8
```

Typing `7` starts as text, but `int()` turns it into the number 7, allowing Python to add 1.

### Learner challenge

Read a typed number of trail tokens, convert it to an integer, and print that number plus 1.

### Success criteria

- Read one reply with `input()`.
- Wrap `input()` inside `int(...)`.
- Print `tokens + 1`.

### Starter code

```python
tokens = int(input())
print(tokens)
```

### Hints

- Keep `input()` inside `int(...)`.
- Store the result in the `tokens` variable.
- Change the print line to add 1: `print(tokens + 1)`.

### Completion message

Your typed number is ready for trail math.

---

## Level 14: Ask Whether Values Match

**Unit 3 · lesson · 6 minutes**

### Objective

Use `==` to ask Python if two values are exactly the same.

### Teaching

A single equals sign `=` stores a value. 
Two equals signs `==` ask a question: "Are these two things the same?" 

Python answers `True` when both values match exactly, and `False` when they do not.

**Why it matters:** Programs need to ask simple yes-or-no questions before they can make decisions.

### Symbols

- `==` — Asks whether values match.
- `True` — Python's answer when they do match.
- `False` — Python's answer when they do not match.

### Example

```python
code = "map"
print(code == "map")
print(code == "rope")
```

**Output:**

```text
True
False
```

The stored text `"map"` matches the text `"map"`, but not `"rope"`.

### Learner challenge

Read a trail word and print whether it exactly matches the word `"map"`.

### Success criteria

- Read one word using `input()`.
- Use `==` (not `=`) to ask the matching question.
- Print the result of `word == "map"`.

### Starter code

```python
word = input()
print(word)
```

### Hints

- Remember, `=` stores a value; `==` asks a question.
- Keep `"map"` in quotes.
- Put `word == "map"` directly inside `print()`.

### Completion message

You can now ask Python a matching question.

---

## Level 15: Combine Comparisons

**Unit 3 · lesson · 6 minutes**

### Objective

Use `and` and `or` to combine small yes-or-no comparisons.

### Teaching

`and` is `True` only when both questions are `True`. `or` is `True` when either question is `True`.

**Why it matters:** Real decisions often depend on more than one small check, such as an age and a pass.

### Symbols

- `and` — Requires both questions to be `True`.
- `or` — Requires at least one question to be `True`.
- `>=` — Checks whether a number reaches a boundary.

### Example

```python
age = 20
pass_word = "yes"
print(age >= 18 and pass_word == "yes")
print(age < 18 or pass_word != "yes")
```

**Output:**

```text
True
False
```

The first combined question has two true parts. The second has no true part.

### Learner challenge

Read an age and a pass reply. Print the allowed check with `and`, then the blocked check with `or`.

### Success criteria

- Print `age >= 18 and pass_word == "yes"` first.
- Print `age < 18 or pass_word != "yes"` second.
- Use both `and` and `or`.

### Starter code

```python
age = int(input("How old are you? "))
pass_word = input("Do you have a pass? ")
print(age >= 18)
print(age < 18)
```

### Hints

- Add the pass question after `and` on the first print line.
- Use `!= "yes"` after `or` on the second line.
- Keep each combined question inside `print()`.

### Completion message

You can combine checks without losing their meaning.

---

## Level 16: Choose Between Two Paths

**Unit 3 · lesson · 6 minutes**

### Objective

Use `if` and `else` to make Python choose between two different messages.

### Teaching

Think of `if` and `else` as a fork in the trail. Python asks the `if` question and follows one path when the answer is `True`; otherwise, it follows the `else` path.

Each path starts after a colon `:`. Indent the lines inside that path by 4 spaces so Python knows which instructions belong together.

**Why it matters:** A decision lets the exact same program respond properly to different replies.

### Symbols

- `if` — Starts the path that runs when the question is `True`.
- `else` — Starts the path that runs when the question is `False`.
- `:` — Starts an indented block.
- `indent` — Blank spaces at the start of a line that group code together.

### Example

```python
ready = input()
if ready == "yes":
    print("Go")
else:
    print("Wait")
```

**Output (if user types yes):**

```text
Go
```

Typing `yes` makes the `if` question `True`, so it runs the first indented line.

### Learner challenge

Read an answer. If the answer is exactly `"yes"`, print `"Open"`. For any other answer, print `"Closed"`.

### Success criteria

- Use `if answer == "yes":`.
- Indent `print("Open")` below the `if`.
- Use `else:` to catch other replies.
- Indent `print("Closed")` below the `else`.

### Starter code

```python
answer = input()
# Add an if / else decision here.

```

### Hints

- The `if` line must end with a colon `:`.
- Use 4 spaces to indent the `print()` lines.
- `else:` has its own colon and does not need a question.

### Completion message

Two paths are now under your control.

---

## Level 17: Choose Among Three Paths

**Unit 3 · lesson · 6 minutes**

### Objective

Use `elif` to add a middle decision path.

### Teaching

`elif` stands for "else if". It goes between `if` and `else`. Python checks `elif` only if the first `if` question was `False`. If the `elif` question is `True`, it runs its indented block.

**Why it matters:** Several clear branches are easier to read than a messy web of separate decisions.

### Symbols

- `elif` — Adds a middle question to check.
- `if` — Checks the first path.
- `else` — Catches anything that didn't match `if` or `elif`.

### Example

```python
score = int(input())
if score < 5:
    print("low")
elif score < 10:
    print("middle")
else:
    print("high")
```

**Output (if user types 7):**

```text
middle
```

A score of 7 is not `< 5`, so Python skips "low". It is `< 10`, so Python prints "middle" and skips the rest.

### Learner challenge

Read a score. Print `"low"` if the score is below 5, `"middle"` if it is below 10, and `"high"` for anything else.

### Success criteria

- Use `if score < 5:`.
- Use `elif score < 10:`.
- Use `else:`.
- Print `low`, `middle`, or `high` indented in the correct branch.

### Starter code

```python
score = int(input())
# Add if, elif, and else branches.

```

### Hints

- Check the smallest boundary first (`< 5`).
- The `elif` word belongs at the exact same left edge as `if` and `else`.
- `else` needs a colon but no question.

### Completion message

You can now route three different outcomes.

---

## Level 18: Checkpoint: Trail Gate

**Unit 3 · checkpoint · 15 minutes**

### Objective

Classify a visitor based on their age using a three-path decision.

### Teaching

This checkpoint combines `input()`, `int()`, comparisons, and an `if / elif / else` chain you have already practiced.

**Why it matters:** A complete decision program turns simple data into a useful result.

### Symbols
- `int(input())` — Reads typed text and turns it into a whole number.
- `if`, `elif`, `else` — Check the first choice, a middle choice, then the remaining choice.
- `:` and indentation — The colon starts a branch; the indented lines belong to that branch.

### Example

```python
name = input()
age = int(input())
if age < 13:
    print(f"{name}: apprentice")
elif age < 18:
    print(f"{name}: scout")
else:
    print(f"{name}: explorer")
```

**Output (if user types Mia, then 12):**

```text
Mia: apprentice
```

The first matching age boundary chooses the visitor's trail role.

### Learner challenge

Read a name, then an age. Print `NAME: apprentice` below 13, `NAME: scout` from 13 through 17, and `NAME: explorer` for 18 and older. (Replace NAME with the typed name).

### Success criteria

- Read `name` and `age` in that exact order.
- Use `age < 13` and `age < 18` as the two boundaries.
- Use one f-string in each branch (e.g., `f"{name}: role"`).

### Starter code

```python
name = input()
age = int(input())
# Classify this visitor with if / elif / else.

```

### Hints

- The youngest group is checked first with `if age < 13:`.
- A 13-year-old is a scout, so check `elif age < 18:` for the middle path.
- Use `print(f"{name}: scout")` inside the middle path.

### Completion message

Path Chooser badge earned. The trail gate knows every visitor.

---

## Level 19: Update a Number in Place

**Unit 4 · lesson · 6 minutes**

### Objective

Use a shortcut to add a value to an existing variable.

### Teaching

`+=` is a shortcut. It adds the number on the right to the value already stored in the variable on the left, updating it instantly. `energy += 2` is the same as writing `energy = energy + 2`.

**Why it matters:** Updating scores, counters, and totals is so common in programming that `+=` saves you time and keeps code clean.

### Symbols

- `+=` — Adds to the existing value and updates the variable.

### Example

```python
energy = 3
energy += 2
print(energy)
```

**Output:**

```text
5
```

The program starts with 3, adds 2 to that 3, making it 5.

### Learner challenge

Start `energy` at `3`, add `2` to it using `+=`, then print it.

### Success criteria

- Use `energy += 2`.
- Produce exactly: `5`.

### Starter code

```python
energy = 3
# Add 2 to energy here.

print(energy)
```

### Hints

- Do not type `energy = 5`.
- Use the shortcut: `energy += 2`.
- The `print(energy)` is already there.

### Completion message

Update complete. Your trail toolkit has grown.

---

## Level 20: Repeat While Something Is True

**Unit 4 · lesson · 6 minutes**

### Objective

Count down from 3 to 1 using a `while` loop.

### Teaching

A `while` loop means "keep doing this while the answer is yes." Python checks its True/False question before each turn and stops when the answer becomes `False`.

The indented lines are the work that repeats. At least one of them usually changes the value in the question so the loop can eventually stop.

**Why it matters:** Loops let a computer do a repetitive task hundreds or thousands of times without you typing hundreds of lines of code.

### Symbols

- `while` — Starts the loop and asks the question.
- `count -= 1` — Subtracts 1 from the count so the loop doesn't run forever.

### Example

```python
count = 3
while count > 0:
    print(count)
    count -= 1
```

**Output:**

```text
3
2
1
```

The loop checks if count is `> 0`. It prints `3`, subtracts `1`, checks again (2 > 0), prints `2`, subtracts `1`, checks again (1 > 0), prints `1`, subtracts `1`. Finally, (0 > 0) is `False`, so the loop stops.

### Learner challenge

Count down from 3 to 1 using a `while` loop.

### Success criteria

- Use `while count > 0:`.
- Indent `print(count)` and `count -= 1` exactly 4 spaces below the `while`.
- Produce exactly `3`, `2`, `1` on separate lines.

### Starter code

```python
count = 3
# Print and reduce count while it is positive.

```

### Hints

- Start with `while count > 0:`.
- Don't forget the colon `:`.
- Be sure to subtract 1 inside the loop using `count -= 1`, otherwise the loop will never stop!

### Completion message

You have mastered repeating instructions with a condition.

---

## Level 21: Visit a Number Sequence

**Unit 4 · lesson · 6 minutes**

### Objective

Use a `for` loop and `range()` to print a sequence of numbers.

### Teaching

Think of a `for` loop as visiting each marker on a short trail. It runs the indented code once for every value in a sequence.

`range(stop)` makes a number sequence that starts at `0` and stops before the boundary. For example, `range(3)` produces `0`, `1`, and `2`; the stopping boundary `3` is not included.

On each visit, Python stores the current number in the name after `for`. The indented lines can use that number.

**Why it matters:** `for` loops are the safest and most common way to run code a specific number of times.

### Symbols

- `for number in` — Starts the loop, placing the current value into the `number` variable.
- `range(3)` — Generates the sequence: `0`, `1`, `2`.

### Example

```python
for step in range(2):
    print(f"Step {step}")
```

**Output:**

```text
Step 0
Step 1
```

`range(2)` supplies `0` and then `1`. On each visit, the current number is
stored in `step`, so the f-string can show which visit is running.

### Learner challenge

Write a `for` loop using `range(3)` to print `0`, `1`, and `2`.

### Success criteria

- Use `for number in range(3):`.
- Indent `print(number)`.
- Produce exactly `0`, `1`, `2` on separate lines.

### Starter code

```python
for number in range(3):
    print(number + 1)
```

### Hints

- Write `for number in range(3):`.
- Don't forget the colon at the end.
- Indent the line `print(number)` underneath it.

### Completion message

Sequence complete. You can now loop a set number of times.

---

## Level 22: Choose Where a Range Starts and Stops

**Unit 4 · lesson · 6 minutes**

### Objective

Choose both the first number and the stopping boundary for a `range()`.

### Teaching

With `range(start, stop)`, you choose the first trail marker as well as the boundary where Python stops.

The first value is where counting starts. The second value is the stopping boundary, and that boundary is not included. For example, `range(1, 5)` produces `1`, `2`, `3`, and `4`.

With only one value, Python still starts at `0`: `range(3)` produces `0`, `1`, and `2`.

**Why it matters:** Choosing a start lets a loop count meaningful labels such
as mile markers instead of always beginning at zero.

### Symbols

- `range(start, stop)` — Counts from `start` up to, but not including, `stop`.
- `start` — The first number the loop receives.
- `stop` — The boundary where the sequence ends; this number is excluded.

### Example

```python
for campsite in range(4, 7):
    print(f"Camp {campsite}")
```

**Output:**

```text
Camp 4
Camp 5
Camp 6
```

The first campsite is `4`. The loop also receives `5` and `6`, then stops
before the boundary `7`.

### Learner challenge

Use a `for` loop and `range(2, 6)` to print the trail markers `2`, `3`, `4`,
and `5`, one per line.

### Success criteria

- Use `range(2, 6)` with exactly two values.
- Print the loop variable on each visit.
- Produce exactly `2`, `3`, `4`, and `5` on separate lines.
- Do not print the stopping boundary `6`.

### Starter code

```python
for marker in range(2, 6):
    print(marker + 1)
```

### Hints

- The first value, `2`, is the first marker. The second value, `6`, is not
  printed.
- Keep `for marker in range(2, 6):` and indent `print(marker)` below it.
- Your output should end at `5`, one before the stop boundary.

### Completion message

You can now choose where a number sequence begins and ends.

---

## Level 23: Keep a Running Total

**Unit 4 · lesson · 6 minutes**

### Objective

Add a sequence of numbers into a single `total` variable, then print the total.

### Teaching

A running total starts before a loop, usually at `0`, and collects each new value with `+=`. Programmers call this kind of collecting variable an "accumulator."

**Why it matters:** This pattern is how computers sum up scores, prices, or distances from a long list of data.

### Symbols

- `total = 0` — Sets up the empty accumulator outside the loop.
- `total += number` — Adds the current loop number to the running total.

### Example

```python
distance = 0
for leg in range(2, 5):
    distance += leg
print(distance)
```

**Output:**

```text
9
```

The loop visits `2`, `3`, and `4`, and `distance` gathers them into `9`.
Notice that `print(distance)` is not indented, so it runs once after the loop
has finished.

### Learner challenge

Add the numbers 1 through 4 into `total`, then print `total`.

### Success criteria

- Use a `for` loop with `range(1, 5)`.
- Put `total += number` inside the loop (indented).
- Produce exactly: `10`.

### Starter code

```python
total = 0
# Add each number from 1 through 4.

print(total)
```

### Hints

- Write `for number in range(1, 5):`.
- Indent `total += number` under the `for` loop.
- Leave the final `print(total)` exactly where it is (unindented).

### Completion message

Running Total complete. You can now accumulate values.

---

## Level 24: Checkpoint: Expedition Counter

**Unit 4 · checkpoint · 15 minutes**

### Objective

Count down from 4 using `while`, then use a `for` loop to add the numbers 1 through 4 into a total.

### Teaching

This checkpoint combines a countdown `while` loop with an accumulator `for` loop in the same program.

**Why it matters:** Real programs often do multiple loop tasks in sequence to process data.

### Symbols
- `while`, `-=` — Repeat while the condition is true, then subtract so the countdown can finish.
- `for`, `range()`, `+=` — Visit each number from `range()` and add it into the running total.

### Example

```python
start = 4
count = start
total = 0

while count > 0:
    print(count)
    count -= 1

for number in range(1, start + 1):
    total += number

print(f"Total: {total}")
```

**Output:**

```text
4
3
2
1
Total: 10
```

### Learner challenge

Count down from 4 to 1, then calculate and print `Total: 10` by adding 1 through 4.

### Success criteria

- Use a `while` loop to print and reduce `count`.
- Use a `for` loop to accumulate `total`.
- Keep `start` unchanged so the second loop can use `start + 1`.
- Produce exactly the 5 lines of output shown in the example.

### Starter code

```python
start = 4
count = start
total = 0
# 1. Write the while loop to count down from 4 to 1.

# 2. Write the for loop to accumulate the total from 1 to 4.

print(f"Total: {total}")
```

### Hints

- Copy the `while count > 0:` loop structure from Level 20.
- Copy the `for number in range(1, start + 1):` structure to add `number` to `total`.
- Ensure your loops are lined up cleanly on the left margin, and only the code inside them is indented.

### Completion message

Expedition Counter complete. Your loops are working perfectly together.

---

## Level 25: Make a List

**Unit 5 · lesson · 6 minutes**

### Objective

Create a list of text items in a specific order, then print the whole list.

### Teaching

Think of a list as a backpack that keeps several items together in one order. In Python, place the items between square brackets `[ ]` and separate them with commas.

**Why it matters:** Lists allow you to group related data together, like a backpack holding many supplies, rather than making 100 separate variables.

### Symbols

- `[` and `]` — Square brackets create the list.
- `,` — Commas separate the items.

### Example

```python
supplies = ["rope", "water", "map"]
print(supplies)
```

**Output:**

```text
['rope', 'water', 'map']
```

Python prints the whole list structure, including the brackets and quotes.

### Learner challenge

Make a list called `supplies` holding exactly `"rope"`, `"water"`, and `"map"` in that order, then print it.

### Success criteria

- Put each quoted word between `[` and `]`.
- Separate them with commas.
- Produce exactly: `['rope', 'water', 'map']`.

### Starter code

```python
supplies = []
print(supplies)
```

### Hints

- Make sure every word has its own quotes: `"rope"`.
- Put commas between the words.
- Type it exactly like this: `["rope", "water", "map"]`.

### Completion message

Make a List complete. Your backpack is organized.

---

## Level 26: Count List Items

**Unit 5 · lesson · 6 minutes**

### Objective

Ask Python how many items are currently in a list.

### Teaching

The `len()` instruction (short for length) counts exactly how many items a list holds.

**Why it matters:** You often don't know exactly how long a list is (especially if a user adds things to it), so `len()` lets the program adapt dynamically.

### Symbols

- `len(list_name)` — Reports the number of items in the list.

### Example

```python
tools = ["map", "lamp", "rope"]
print(len(tools))
```

**Output:**

```text
3
```

Because there are 3 items inside the brackets, `len()` answers 3.

### Learner challenge

Make a three-item `tools` list and print its length.

### Success criteria

- Put the `tools` list inside `len()`.
- Put `len()` inside `print()`.
- Produce exactly: `3`.

### Starter code

```python
tools = ["map", "lamp", "rope"]
print(0)
```

### Hints

- Replace `0` with `len(tools)`.
- It should look like nesting dolls: `print(len(tools))`.

### Completion message

Count List Items complete. You can measure your inventory.

---

## Level 27: Pick an Item by Position

**Unit 5 · lesson · 6 minutes**

### Objective

Print exactly one specific item from a list using its position.

### Teaching

Imagine that every list item sits in a numbered slot. Put a slot number in square brackets after the list name to pick that item; this number is called an "index."

Python starts indexes at `0`, so the *first* item is `[0]`, the *second* item is `[1]`, and so on.

**Why it matters:** You often need to extract a specific piece of data from a list without looking at the whole thing.

### Symbols

- `[1]` — Accesses the item at index 1 (the second item).

### Example

```python
route = ["north", "east", "south"]
print(route[1])
```

**Output:**

```text
east
```

`"north"` is at position 0. `"east"` is at position 1.

### Learner challenge

Print the *second* route direction from the `route` list.

### Success criteria

- Use `route[1]` to get the second item.
- Produce exactly: `east`.

### Starter code

```python
route = ["north", "east", "south"]
print(route[0])
```

### Hints

- The starter code prints `route[0]`, which is "north".
- Change the `0` to a `1` to get "east".

### Completion message

Pick an Item complete. You know how to find exact coordinates.

---

## Level 28: Change and Add List Items

**Unit 5 · lesson · 6 minutes**

### Objective

Replace one list item by position, then add another item at the end.

### Teaching

Assigning to `list[index]` replaces the item at that position. `.append(value)` adds a new item at the end.

**Why it matters:** A list can correct an existing item and grow as new information arrives.

### Symbols

- `list[index] = value` — Replaces the item at one position.
- `.append()` — Adds a new item at the end.

### Example

```python
supplies = ["rope", "water"]
supplies[0] = "map"
supplies.append("snacks")
print(supplies)
```

**Output:**

```text
['map', 'water', 'snacks']
```

Index `0` replaces the first item, then `append()` adds one more item at the end.

### Learner challenge

Replace `"rope"` with `"map"`, append `"snacks"`, then print the completed list.

### Success criteria

- Use `supplies[0] = "map"`.
- Call `supplies.append("snacks")`.
- Produce exactly: `['map', 'water', 'snacks']`.

### Starter code

```python
supplies = ["rope", "water"]
# Replace rope, then append snacks.
print(supplies)
```

### Hints

- The first item uses index `0`.
- Replace it before calling `supplies.append("snacks")`.
- Let the existing `print(supplies)` show the finished list.

### Completion message

You can correct a list item and grow the inventory.

---

## Level 29: Visit Every List Item

**Unit 5 · lesson · 6 minutes**

### Objective

Print every item in a list on its own line using a `for` loop.

### Teaching

A `for` loop is perfectly designed to work with lists. If you type `for item in list:`, the loop will automatically run once for every single item in the list, in order.

**Why it matters:** This is the most common way to process large amounts of data in Python.

### Symbols

- `for item in list:` — Pulls out each item one by one.

### Example

```python
supplies = ["rope", "water", "map"]
for item in supplies:
    print(item)
```

**Output:**

```text
rope
water
map
```

The loop pulls out `"rope"`, prints it, pulls out `"water"`, prints it, and so on.

### Learner challenge

Print every supply on its own line with a `for` loop.

### Success criteria

- Use `for item in supplies:`.
- Indent `print(item)`.
- Produce exactly `rope`, `water`, and `map` on separate lines.

### Starter code

```python
supplies = ["rope", "water", "map"]
# Visit each item.

```

### Hints

- Create a loop: `for item in supplies:`.
- Put `print(item)` indented below it.
- Notice it prints `item`, not `supplies`.

### Completion message

Visit Every List Item complete. You can process whole collections of data.

---

## Level 30: Checkpoint: Supply Manifest

**Unit 5 · checkpoint · 15 minutes**

### Objective

Append an item, print the list length, and then loop through every item.

### Teaching

This checkpoint combines making, extending, counting, and visiting a list.

**Why it matters:** This combines all list operations into a single useful program.

### Symbols
- `.append()` — Adds one new item to the end of a list.
- `len()` — Counts how many items are in a list.
- `for item in list:` — Visits one item at a time and stores that current item in `item`.

### Example

```python
supplies = ["rope", "water"]
supplies.append("map")
print(len(supplies))

for item in supplies:
    print(item)
```

**Output:**

```text
3
rope
water
map
```

### Learner challenge

Append `"map"` to `supplies`, print the total number of items, then print every supply individually.

### Success criteria

- Append `"map"` before you call `len(supplies)`.
- Produce exactly the 4 lines of output shown in the example.

### Starter code

```python
supplies = ["rope", "water"]
# Add map, print the count, then list each supply.

```

### Hints

- Use `supplies.append("map")` first.
- Next, use `print(len(supplies))` to print the number `3`.
- Finally, build a `for item in supplies:` loop.

### Completion message

Supply Manifest complete. You have mastered lists.

---

## Level 31: Label Values in a Dictionary

**Unit 6 · lesson · 6 minutes**

### Objective

Create a structure that pairs labels (keys) with values.

### Teaching

Think of a dictionary as a labeled information card: each label points to one value. Python calls each label a "key."

Create a dictionary with curly braces `{ }`. Inside, join each key to its value with a colon, like `"key": "value"`, and separate pairs with commas.

**Why it matters:** Dictionaries are perfect for storing real-world profiles (like a user's name, age, and role) where a label makes more sense than a number.

### Symbols

- `{ }` — Curly braces create a dictionary.
- `:` — Links the key on the left to the value on the right.

### Example

```python
explorer = {"name": "Mia", "role": "scout"}
print(explorer)
```

**Output:**

```text
{'name': 'Mia', 'role': 'scout'}
```

The key `"name"` holds `"Mia"`. The key `"role"` holds `"scout"`.

### Learner challenge

Store `"Mia"` and `"scout"` under the `"name"` and `"role"` keys in the `explorer` dictionary, then print it.

### Success criteria

- Write quoted key-value pairs inside the braces.
- Use a colon `:` between a key and its value.
- Use a comma `,` between pairs.

### Starter code

```python
explorer = {}
print(explorer)
```

### Hints

- Put `"name": "Mia"` inside the curly braces.
- Add a comma, then put `"role": "scout"`.
- It should look exactly like the example.

### Completion message

Label Values in a Dictionary complete. Your data now has clear labels.

---

## Level 32: Look Up a Dictionary Value

**Unit 6 · lesson · 6 minutes**

### Objective

Print one specific value from a dictionary using its key.

### Teaching

To read a value from a dictionary, put the quoted key inside square brackets `[ ]` right next to the dictionary's name.

**Why it matters:** You can pull exactly the piece of information you need without looking at the whole dictionary.

### Symbols

- `record["name"]` — Looks inside `record` and retrieves the value attached to `"name"`.

### Example

```python
record = {"name": "Mia", "role": "scout"}
print(record["name"])
```

**Output:**

```text
Mia
```

Python sees `record["name"]` and replaces it with `"Mia"`.

### Learner challenge

Print the value associated with the `"name"` key from the `record` dictionary.

### Success criteria

- Put the quoted key `"name"` inside square brackets.
- Put that inside `print()`.
- Produce exactly: `Mia`.

### Starter code

```python
record = {"name": "Mia", "role": "scout"}
print(record)
```

### Hints

- Change `print(record)` to `print(record["name"])`.
- Make sure `"name"` has quotes!

### Completion message

Look Up a Dictionary Value complete. You can extract exact details.

---

## Level 33: Change a Dictionary Value

**Unit 6 · lesson · 6 minutes**

### Objective

Update the value attached to an existing dictionary key.

### Teaching

Assigning a value using a dictionary key looks exactly like creating a normal variable, but you put the key in brackets. If the key exists, Python replaces the old value with the new one.

**Why it matters:** You can update a user's profile or status easily as the program runs.

### Symbols

- `record[key] = value` — Replaces the value for that key.

### Example

```python
record = {"role": "scout"}
record["role"] = "explorer"
print(record["role"])
```

**Output:**

```text
explorer
```

The old role `"scout"` is replaced by `"explorer"`.

### Learner challenge

Change `record`'s role from `"scout"` to `"explorer"`, then print it.

### Success criteria

- Use `record["role"] = "explorer"`.
- Produce exactly: `explorer`.

### Starter code

```python
record = {"role": "scout"}
# Update role below this line.

print(record["role"])
```

### Hints

- On the blank line, assign a new value: `record["role"] = "explorer"`.
- Keep the `print` line exactly as it is.

### Completion message

Change a Dictionary Value complete. You can rewrite records.

---

## Level 34: Visit Dictionary Keys

**Unit 6 · lesson · 6 minutes**

### Objective

Print every key in a dictionary using a `for` loop.

### Teaching

When you use a standard `for` loop directly on a dictionary, it automatically visits the dictionary's *keys* (the labels), not the values.

**Why it matters:** This is how you discover what labels exist inside a dictionary.

### Symbols

- `for key in record:` — Pulls out the labels (keys) one by one.

### Example

```python
record = {"name": "Mia", "role": "scout"}
for key in record:
    print(key)
```

**Output:**

```text
name
role
```

It prints the keys, skipping over "Mia" and "scout".

### Learner challenge

Print each key in `record` with a `for` loop.

### Success criteria

- Use `for key in record:`.
- Indent `print(key)`.
- Produce exactly `name` and `role` on separate lines.

### Starter code

```python
record = {"name": "Mia", "role": "scout"}
# Visit the keys.

```

### Hints

- Start the loop: `for key in record:`.
- Print the `key` variable on the next line.

### Completion message

Visit Dictionary Keys complete. You know how to read the labels.

---

## Level 35: Visit Dictionary Key-Value Pairs

**Unit 6 · lesson · 6 minutes**

### Objective

Print both the key and the value together from a dictionary.

### Teaching

To loop through both the labels and their contents, add `.items()` to the dictionary in your loop. This gives you *two* variables for the loop: one for the key, and one for the value.

**Why it matters:** This is the best way to print or process everything inside a dictionary at once.

### Symbols

- `.items()` — Extracts pairs of (key, value) from the dictionary.
- `key, value` — Two variables that catch the pair on each loop step.

### Example

```python
record = {"name": "Mia", "role": "scout"}
for key, value in record.items():
    print(f"{key}: {value}")
```

**Output:**

```text
name: Mia
role: scout
```

The first loop gets `"name"` and `"Mia"`. The second gets `"role"` and `"scout"`.

### Learner challenge

Use `.items()` to print each record key and value.

### Success criteria

- Write `for key, value in record.items():`.
- Use an f-string to format the output exactly as `key: value`.

### Starter code

```python
record = {"name": "Mia", "role": "scout"}
# Unpack key and value from record.items().

```

### Hints

- Copy the loop from the example: `for key, value in record.items():`.
- Print them using: `print(f"{key}: {value}")`.

### Completion message

Visit Dictionary Key-Value Pairs complete. You can inspect all data.

---

## Level 36: Checkpoint: Explorer Record

**Unit 6 · checkpoint · 15 minutes**

### Objective

Build a record, update a value, and print every key-value pair.

### Teaching

This checkpoint tests building, updating, and visiting a labelled dictionary record.

**Why it matters:** This prepares you for managing complex data.

### Symbols
- `{ }` — Makes a dictionary that stores labelled key-and-value pairs.
- `dict["key"] = new_value` — Replaces the value stored under one dictionary key.
- `dict.items()` — Gives a loop each key and its matching value.

### Example

```python
record = {"name": "Mia", "role": "scout"}
record["role"] = "explorer"

for key, value in record.items():
    print(f"{key}: {value}")
```

**Output:**

```text
name: Mia
role: explorer
```

### Learner challenge

Build Mia's record, promote her role to `"explorer"`, and print every key-value pair.

### Success criteria

- Change the `role` value *before* you run the `.items()` loop.
- Produce exactly `name: Mia` and `role: explorer`.

### Starter code

```python
record = {"name": "Mia", "role": "scout"}
# Update role, then loop and print the record.

```

### Hints

- Use `record["role"] = "explorer"` to update.
- Use `for key, value in record.items():` to loop.
- Use `print(f"{key}: {value}")` to print.

### Completion message

Explorer Record complete. You have mastered dictionaries.

---

## Level 37: Pack and Unpack a Tuple

**Unit 7 · lesson · 6 minutes**

### Objective

Create a fixed pair of numbers and separate them into two variables.

### Teaching

A tuple keeps values together when the group should stay fixed, like a pair of map coordinates. Write its values between parentheses `( )`, separated by commas.

After a tuple is made, you cannot replace or append its items. You can "unpack" the tuple by giving each position its own variable in one line.

**Why it matters:** Tuples are used to group data that should never be separated or changed, like map coordinates (x, y).

### Symbols

- `(4, 9)` — Creates a tuple.
- `x, y =` — Unpacks the tuple into `x` and `y`.

### Example

```python
location = (4, 9)
x, y = location
print(f"{x}, {y}")
```

**Output:**

```text
4, 9
```

`4` goes directly into `x`, and `9` goes directly into `y`.

### Learner challenge

Make `location = (4, 9)`, unpack it into `x` and `y`, then print them.

### Success criteria

- Use `x, y = location`.
- Produce exactly: `4, 9`.

### Starter code

```python
location = (4, 9)
# Unpack location and print the two values.

```

### Hints

- Type `x, y = location` to split the tuple.
- Use an f-string to print: `print(f"{x}, {y}")`.

### Completion message

Pack and Unpack a Tuple complete. Fixed coordinates acquired.

---

## Level 38: Keep Unique Values in a Set

**Unit 7 · lesson · 6 minutes**

### Objective

Use a set to automatically remove duplicate items.

### Teaching

A set keeps one copy of each value. Write its single items between curly braces `{ }`; unlike a dictionary, a set does not use key-value pairs.

If the same value appears more than once when you make a set, Python keeps it only once. Every item in the finished set is unique.

**Why it matters:** Sets make it easy to remove repeats or check whether a value has already appeared.

### Symbols

- `{ }` with single items — Creates a set.

### Example

```python
tags = {"river", "river", "forest"}
print(len(tags))
```

**Output:**

```text
2
```

Even though you typed 3 items, the set keeps `"river"` only once, leaving 2 unique items.

### Learner challenge

Make a set with a repeated `"river"` tag and print its unique count.

### Success criteria

- Put the `tags` set inside `len()`.
- Produce exactly: `2`.

### Starter code

```python
tags = {"river", "river", "forest"}
print(0)
```

### Hints

- Replace `0` with `len(tags)`.

### Completion message

Unique Values complete. Duplicate data safely removed.

---

## Level 39: Ask Whether a Collection Contains a Value

**Unit 7 · lesson · 6 minutes**

### Objective

Check if a specific item exists inside a collection.

### Teaching

The `in` word asks Python a True/False question: "Is this item inside this collection?"

**Why it matters:** It lets you check for an item instantly without having to write a `for` loop to search through the whole thing.

### Symbols

- `in` — Asks if the left item exists inside the right collection.

### Example

```python
tags = {"river", "forest"}
print("river" in tags)
```

**Output:**

```text
True
```

Python checks the set, finds `"river"`, and answers `True`.

### Learner challenge

Print whether the word `"river"` is in the `tags` set.

### Success criteria

- Use `"river" in tags`.
- Produce exactly: `True`.

### Starter code

```python
tags = {"river", "forest"}
print(False)
```

### Hints

- Change `False` to `"river" in tags`.

### Completion message

Ask Whether a Collection Contains a Value complete.

---

## Level 40: Use Membership with Different Collections

**Unit 7 · lesson · 6 minutes**

### Objective

Use the `in` tool on both lists and dictionaries.

### Teaching

The `in` word works on lists, sets, tuples, and dictionaries. 
**Important:** When you use `in` on a dictionary, Python only searches the *keys* (labels), not the values!

**Why it matters:** `in` is a universal tool that works across almost all Python data shapes.

### Symbols

- `in` — Checks lists for items, and checks dictionaries for keys.

### Example

```python
route = ["north", "east"]
record = {"camp": "Pine"}

print("east" in route)
print("camp" in record)
```

**Output:**

```text
True
True
```

`"east"` is an item in the list. `"camp"` is a key in the dictionary.

### Learner challenge

Check for `"east"` in the `route` list and `"camp"` in the `record` dictionary.

### Success criteria

- Write two print statements using `in`.
- Produce exactly: `True`, then `True` on the next line.

### Starter code

```python
route = ["north", "east"]
record = {"camp": "Pine"}
# Print two membership checks below.

```

### Hints

- Type `print("east" in route)`.
- Type `print("camp" in record)` on the next line.

### Completion message

Use Membership complete. You can search any collection.

---

## Level 41: Choose a Collection for the Job

**Unit 7 · lesson · 6 minutes**

### Objective

Identify how a list, tuple, and set differ from one another.

### Teaching

Python has different collections for different jobs:
- **List `[ ]`**: Ordered, can be changed, allows duplicates. Best for step-by-step sequences.
- **Tuple `( )`**: Fixed, cannot be changed. Best for locked groupings like coordinates.
- **Set `{ }`**: Unordered, no duplicates allowed. Best for checking if an item exists quickly.

**Why it matters:** Choosing the right shape for your data prevents bugs.

### Example

```python
route = ["north", "east"]
coordinates = (4, 9)
tags = {"river", "forest"}

print(route[0])
print(coordinates[1])
print("river" in tags)
```

**Output:**

```text
north
9
True
```

### Learner challenge

Create the `route` list, `coordinates` tuple, and `tags` set exactly as shown, and print the requested checks.

### Success criteria

- `route` uses brackets `[ ]`.
- `coordinates` uses parentheses `( )`.
- `tags` uses braces `{ }`.
- Output exactly matches the example.

### Starter code

```python
# Create route, coordinates, and tags, then print the requested checks.

```

### Hints

- Copy the 6 lines of code from the example perfectly.
- Notice how different brackets behave.

### Completion message

Choose a Collection complete. You know which container to pack.

---

## Level 42: Checkpoint: Route Tags

**Unit 7 · checkpoint · 15 minutes**

### Objective

Unpack a tuple, check membership in a set, and count unique items.

### Teaching

This checkpoint combines tuples, sets, unpacking, `len()`, and `in`.

**Why it matters:** It proves you can mix and match different collections in a single program.

### Symbols
- `x, y = ` — Unpacks the first tuple value into `x` and the second into `y`.
- `in` — Asks whether a value is inside a collection, returning `True` or `False`.
- `len()` — Counts the values in the set after duplicates have been removed.

### Example

```python
coordinates = (4, 9)
tags = {"river", "river", "forest"}

x, y = coordinates
print(f"{x}, {y}")
print("river" in tags)
print(len(tags))
```

**Output:**

```text
4, 9
True
2
```

### Learner challenge

Unpack the `coordinates`, confirm `"river"` is tagged, and print the number of unique tags.

### Success criteria

- Unpack `coordinates` before making the f-string.
- Produce exactly the 3 lines of output shown in the example.

### Starter code

```python
coordinates = (4, 9)
tags = {"river", "river", "forest"}
# Complete the route tag report below.

```

### Hints

- Extract `x` and `y` using unpacking.
- Print them using an f-string: `print(f"{x}, {y}")`.
- Print `"river" in tags`.
- Print `len(tags)`.

### Completion message

Route Tags complete. You have mastered Python's core collections.

---

## Level 43: Define and Call a Function

**Unit 8 · lesson · 6 minutes**

### Objective

Create a custom reusable instruction (a function) and then trigger it.

### Teaching

Think of a function as a recipe you can save and use again. The indented instructions are the recipe steps, and the function name lets you find them later.

Define the function with `def`, its name, parentheses `()`, and a colon `:`. Defining it saves the steps without running them. To run them, "call" the function later by typing its name with parentheses, unindented.

**Why it matters:** Functions let you write code once and run it many times without copy-pasting.

### Symbols

- `def` — Defines the function.
- `signal()` — The name of your function.
- `:` and indent — Groups the code that belongs to the function.

### Example

```python
def signal():
    print("Ready")

signal()
```

**Output:**

```text
Ready
```

Python memorizes `def signal():`. Later, when it sees `signal()`, it runs the memorized `print("Ready")`.

### Learner challenge

Define a function called `signal()` that prints `"Ready"`, then call it.

### Success criteria

- A function body must be indented below `def`.
- The function call must *not* be indented.
- Produce exactly: `Ready`.

### Starter code

```python
def signal():
    # Print Ready here.

# Call signal() below.

```

### Hints

- Replace the first note with an indented `print("Ready")`.
- Replace the second note with an unindented `signal()`.

### Completion message

Define and Call complete. You can create your own commands.

---

## Level 44: Receive a Value with a Parameter

**Unit 8 · lesson · 6 minutes**

### Objective

Give a function a variable inside its parentheses so it can accept data.

### Teaching

A "parameter" is a variable placed inside the parentheses of a `def`. It acts as a blank slot waiting to receive data when the function is called.

**Why it matters:** Parameters let a function do slightly different work each time it runs, rather than doing exactly the same thing.

### Symbols

- `(name)` — A parameter slot waiting for data.

### Example

```python
def greet(name):
    print(f"Hello, {name}")

greet("Mia")
```

**Output:**

```text
Hello, Mia
```

When `greet("Mia")` is called, `"Mia"` slides into the `name` parameter slot, and the function uses it.

### Learner challenge

Define `greet(name)` and print a greeting using its parameter.

### Success criteria

- Put `name` inside the parentheses in the `def` line.
- Put `name` in the f-string inside the function.
- Produce exactly: `Hello, Mia`.

### Starter code

```python
def greet():
    # Use name in a greeting.

greet("Mia")
```

### Hints

- Change `def greet():` to `def greet(name):`.
- Indent `print(f"Hello, {name}")` below it.
- Leave `greet("Mia")` exactly as is.

### Completion message

Receive a Value complete. Your functions can now accept data.

---

## Level 45: Supply Arguments to a Function

**Unit 8 · lesson · 6 minutes**

### Objective

Pass multiple pieces of data into a function at the same time.

### Teaching

When calling a function, the actual data you put inside the parentheses are called "arguments". If a function has two parameters, you must provide two arguments, separated by a comma. They match up in order from left to right.

**Why it matters:** Functions can process multiple pieces of data at once to solve more complex problems.

### Symbols

- `(left, right)` — Two parameters waiting for data.
- `(3, 4)` — Two arguments being passed in.

### Example

```python
def add(left, right):
    print(left + right)

add(3, 4)
```

**Output:**

```text
7
```

`3` goes into `left`. `4` goes into `right`. The function adds them.

### Learner challenge

Finish the `add(left, right)` function call by giving it the numbers `3` and `4`.

### Success criteria

- The first argument becomes `left` and the second becomes `right`.
- Produce exactly: `7`.

### Starter code

```python
def add(left, right):
    print(left + right)

# Call add with two numbers.
add()
```

### Hints

- Change `add()` to `add(3, 4)`.

### Completion message

Supply Arguments complete. You can route data into your functions.

---

## Level 46: Return a Result

**Unit 8 · lesson · 6 minutes**

### Objective

Use `return` to send a calculation back out of a function instead of printing it.

### Teaching

Printing only shows text on a screen. If you want the rest of your program to *use* the result of a function's math, the function must `return` it. 

When a function hits the `return` word, it immediately exits and spits that value back out to the place that called it.

**Why it matters:** `return` is the backbone of programming. It lets functions act like calculation machines that feed answers back into your code.

### Symbols

- `return` — Sends a value back to the caller and stops the function.

### Example

```python
def double(number):
    return number * 2

print(double(4))
```

**Output:**

```text
8
```

`double(4)` turns into `8`, and then `print()` shows that `8`.

### Learner challenge

Write the code inside `double()` to return twice the given number.

### Success criteria

- Use `return`, not `print`, inside the function.
- Produce exactly: `8`.

### Starter code

```python
def double(number):
    # Return number * 2.

print(double(4))
```

### Hints

- Replace the note with `return number * 2`.
- Make sure it is indented!

### Completion message

Return a Result complete. Your functions can hand back answers.

---

## Level 47: Provide a Default Argument

**Unit 8 · lesson · 6 minutes**

### Objective

Give a parameter a backup value to use if the caller forgets to provide one.

### Teaching

You can give a parameter a default value using `=` inside the `def` parentheses. If the caller provides data, the default is ignored. If the caller provides nothing, the default is used.

**Important:** Parameters with defaults must go *after* normal parameters.

**Why it matters:** Defaults make functions easier to call because you don't have to provide data for every single option.

### Symbols

- `role="scout"` — Provides a default fallback value.

### Example

```python
def badge(name, role="scout"):
    print(f"{name}: {role}")

badge("Mia")
badge("Ari", "guide")
```

**Output:**

```text
Mia: scout
Ari: guide
```

Because the first call missed a second argument, `"scout"` filled in automatically.

### Learner challenge

Give the `badge` function a default `role` of `"scout"`, and call it with only `"Mia"`.

### Success criteria

- Put the default after the required parameter.
- Produce exactly: `Mia: scout`.

### Starter code

```python
def badge(name, role):
    print(f"{name}: {role}")

badge("Mia")
```

### Hints

- Change `def badge(name, role):` to `def badge(name, role="scout"):`.
- Leave the call as `badge("Mia")`.

### Completion message

Provide a Default Argument complete. Your functions are flexible.

---

## Level 48: Checkpoint: Route Analyzer

**Unit 8 · checkpoint · 15 minutes**

### Objective

Define a function that takes a list, counts it, and returns a formatted message.

### Teaching

This checkpoint tests `def`, parameters, `return`, and combining them with earlier list tools.

**Why it matters:** Writing functions that manipulate data and return strings is a core daily programming task.

### Symbols
- `def function(param):` — Defines a reusable function and names the value it receives.
- `return` — Sends the function's answer back to the line that called it.
- `len()` — Counts the number of stops in the route list.

### Example

```python
def analyze(route):
    return f"Stops: {len(route)}"

print(analyze(["north", "east", "south"]))
```

**Output:**

```text
Stops: 3
```

### Learner challenge

Define an `analyze(route)` function that counts the route list and returns the text `Stops: ` followed by the length.

### Success criteria

- Define the function correctly.
- Use `len(route)` inside an f-string in the `return` line.
- Produce exactly: `Stops: 3`.

### Starter code

```python
# Define analyze(route) here.

print(analyze(["north", "east", "south"]))
```

### Hints

- Start with `def analyze(route):`.
- Indent `return f"Stops: {len(route)}"` below it.

### Completion message

Route Analyzer complete. You have mastered basic functions.

---

## Level 49: Read an Error Message

**Unit 9 · lesson · 6 minutes**

### Objective

Identify and fix a bug by reading Python's error output.

### Teaching

An error message is a clue, not a dead end. When Python cannot continue, it shows where it stopped and names the kind of problem it found.

The full error report is called a "traceback." Start with its last line, then use the line information above it to find the code that needs attention.

**Why it matters:** Errors happen to everyone. Learning to read the traceback removes the panic from debugging.

### Symbols

- `TypeError` — An error meaning Python cannot mix two different types of data (like numbers and text).

### Example Code (Broken)

```python
number = "4"
print(number + 1)
```

**Error output:**
```text
TypeError: can only concatenate str (not "int") to str
```
The traceback says we are trying to add a string (text) to an int (math number).

### Learner challenge

Repair the broken code by fixing the variable so it can be added to a number, resulting in `5`.

### Success criteria

- Fix the code so it does not crash.
- Produce exactly: `5`.

### Starter code

```python
number = "4"
print(number + 1)
```

### Hints

- `"4"` is text (a string) because of the quotes.
- Change it to a real math number by removing the quotes.

### Completion message

Read an Error Message complete. You used Python's clue to fix a bug.

---

## Level 50: Catch Division by Zero

**Unit 9 · lesson · 6 minutes**

### Objective

Use `try` and `except` to safely handle a math error without crashing.

### Teaching

`try` and `except` let you plan a safe fallback for a known problem. Python attempts the indented code under `try`; if the named error happens, it runs the matching `except` block instead of stopping the whole program.

**Why it matters:** Good programs expect some inputs or calculations to fail and respond with a clear, safe result.

### Symbols

- `try:` — Tells Python to attempt the indented code.
- `except ZeroDivisionError:` — Handles this specific math error and runs the fallback code.

### Example

```python
try:
    print(10 / 0)
except ZeroDivisionError:
    print("cannot divide")
```

**Output:**

```text
cannot divide
```

Python attempts `10 / 0`, meets a `ZeroDivisionError`, and runs the fallback in the `except` block.

### Learner challenge

Catch dividing `10` by `0` and print `"cannot divide"` as the fallback.

### Success criteria

- Indent `print("cannot divide")` below `except ZeroDivisionError:`.
- Produce exactly: `cannot divide`.

### Starter code

```python
try:
    print(10 / 0)
except ZeroDivisionError:
    # Print the fallback.

```

### Hints

- Replace the note with `print("cannot divide")`.
- Make sure it is indented exactly 4 spaces below `except`.

### Completion message

Catch Division by Zero complete. You handled a math error safely.

---

## Level 51: Catch Number Conversion Errors

**Unit 9 · lesson · 6 minutes**

### Objective

Use `try` and `except` to catch when `int()` fails to convert text.

### Teaching

If you ask Python to turn `"map"` into a number using `int("map")`, it crashes with a `ValueError` because words aren't numbers. We can catch this specific error.

**Why it matters:** When taking user input, users often type words when you ask for numbers. Catching this prevents your program from breaking.

### Symbols

- `ValueError` — The error name for when a value can't be converted.

### Example

```python
try:
    print(int("map"))
except ValueError:
    print("not a number")
```

**Output:**

```text
not a number
```

### Learner challenge

Catch the failed `int()` conversion and print `"not a number"`.

### Success criteria

- Use `except ValueError:` to catch the crash.
- Print exactly: `not a number`.

### Starter code

```python
try:
    print(int("map"))
except:
    # Fix the except line and print the fallback.
    pass
```

### Hints

- Change `except:` to `except ValueError:`.
- Replace `pass` with `print("not a number")`.

### Completion message

Number Conversion Errors complete. Bad data can't stop you.

---

## Level 52: Build a Safe Converter

**Unit 9 · lesson · 6 minutes**

### Objective

Define a function that safely converts text to a number, returning `0` if it fails.

### Teaching

You can put `try` and `except` directly inside a function. If the `try` succeeds, you `return` the converted number. If it triggers the `except` block, you `return` a safe default, like 0.

**Why it matters:** Wrapping dangerous code inside a safe function cleans up the rest of your program.

### Symbols
- `return int(text)` — Returns the successful number.
- `return 0` — Returns a safe backup if it fails.

### Example

```python
def safe_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(safe_number("7"))
print(safe_number("map"))
```

**Output:**

```text
7
0
```

`"7"` converts successfully and returns `7`. `"map"` raises a `ValueError`, so the fallback path returns `0`.

### Learner challenge

Define `safe_number(text)` to return the integer if successful, or `0` if it fails.

### Success criteria

- Return from both the `try` and `except` paths.
- Produce exactly: `0`.

### Starter code

```python
def safe_number(text):
    # Try int(text); return 0 for ValueError.

print(safe_number("map"))
```

### Hints

- Add `try:` and indent `return int(text)` under it.
- Add `except ValueError:` and indent `return 0` under it.

### Completion message

Safe Converter complete. You have built a shield for your data.

---

## Level 53: Stop Early for Invalid Data

**Unit 9 · lesson · 6 minutes**

### Objective

Use `if` and `return` to stop a function early if a rule is broken.

### Teaching

When a function hits `return`, it stops immediately. You can use an `if` statement at the top of a function to check for bad data, and `return` an error instantly. This is called an "early return" or "guard clause".

**Why it matters:** Guard clauses stop bad data before it ruins the rest of your function's math.

### Symbols

- `if value <= 0:` — Checks if the number breaks the rule.
- `return "invalid"` — Exits immediately with an error message.

### Example

```python
def positive(text):
    value = int(text)
    if value <= 0:
        return "invalid"
    return value

print(positive("0"))
```

**Output:**

```text
invalid
```

Because 0 is not positive, the function returns `"invalid"` and skips the final return.

### Learner challenge

Return exactly `"invalid"` early if the converted number is `0` or less.

### Success criteria

- Put the `return "invalid"` inside the `if` block.
- Produce exactly: `invalid`.

### Starter code

```python
def positive(text):
    value = int(text)
    # Return "invalid" for 0 or less.

print(positive("0"))
```

### Hints

- Write `if value <= 0:` and indent `return "invalid"` under it.
- Add `return value` at the bottom, unindented from the `if`.

### Completion message

Early Return complete. Your functions can defend themselves.

---

## Level 54: Checkpoint: Safe Score

**Unit 9 · checkpoint · 15 minutes**

### Objective

Define a function that safely calculates an average, guarding against division by zero.

### Teaching

This checkpoint tests writing a function that checks for a math rule (you can't divide by zero) and uses an early return.

**Why it matters:** Finding bugs by guarding your math prevents sudden crashes in the real world.

### Symbols
- `if count == 0:` — Checks for zero before Python tries to divide by it.
- `return "invalid"` — Stops the function early with a safe text result.
- `return total / count` — Returns the average only after the zero check has passed.

### Example

```python
def safe_average(total, count):
    if count == 0:
        return "invalid"
    return total / count

print(safe_average(10, 0))
```

**Output:**

```text
invalid
```

### Learner challenge

Define `safe_average(total, count)`. If `count` is 0, return `"invalid"`. Otherwise, return `total / count`.

### Success criteria

- Check `count == 0` before doing the math.
- Produce exactly: `invalid`.

### Starter code

```python
def safe_average(total, count):
    # Guard zero before dividing.

print(safe_average(10, 0))
```

### Hints

- Add `if count == 0:` and `return "invalid"`.
- Add `return total / count` on the bottom line.

### Completion message

Safe Score complete. You have mastered safe mathematics.

---

## Level 55: Open a File Safely

**Unit 10 · lesson · 6 minutes**

### Objective

Open a text file to write data into it.

### Teaching

Think of `open()` as opening a notebook your program can read or write. In this course, the notebook is a file inside the mission's private workspace.

Use `with open("filename.txt", "w") as file:` to open it in write mode. The `"w"` creates the file or replaces its earlier contents. Indented lines use the open file; when the `with` block ends, Python closes it automatically.

**Why it matters:** Files let one part of a program save text that another part can read later in the same workflow.

### Symbols

- `with open` — Opens the file safely.
- `"w"` — Write mode.
- `as file:` — Gives the opened file the temporary name `file`.

### Example

```python
with open("note.txt", "w") as file:
    file.write("ready")
print("saved")
```

**Output:**

```text
saved
```

Trailcraft creates `note.txt` in the mission workspace and writes `"ready"` into it. The final line prints `saved` on the screen.

### Learner challenge

Open `note.txt` for writing, write `"ready"`, and print `"saved"` to the screen.

### Success criteria

- The `file.write()` line must be indented inside `with`.
- `print("saved")` must *not* be indented.
- Produce exactly: `saved`.

### Starter code

```python
with open("note.txt", "w") as file:
    # Write ready.
print("saved")
```

### Hints

- Replace the note with `file.write("ready")`.
- Make sure it is indented exactly 4 spaces.

### Completion message

Open a File complete. You can create a record in the mission workspace.

---

## Level 56: Write Text to an Open File

**Unit 10 · lesson · 6 minutes**

### Objective

Use the `write` instruction to put text into a file.

### Teaching

Once a file is open in `"w"` mode, `file.write("text")` pushes that exact text into the file. It does not print to the screen.

**Why it matters:** Writing strings to a file is the core of creating logs, saved games, or reports.

### Symbols

- `file.write()` — Pushes text into the opened file.

### Example

```python
with open("note.txt", "w") as file:
    file.write("trail")
print("written")
```

**Output:**

```text
written
```

### Learner challenge

Write `"trail"` to `note.txt` and print `"written"` to the screen.

### Success criteria

- Call `file.write("trail")`.
- Produce exactly: `written`.

### Starter code

```python
with open("note.txt", "w") as file:
    # Write trail.
print("written")
```

### Hints

- Replace the note with `file.write("trail")`.

### Completion message

Write Text complete. Your data is safely stored.

---

## Level 57: Put Lines in a Text File

**Unit 10 · lesson · 6 minutes**

### Objective

Write two different lines of text into a file using the newline symbol `\n`.

### Teaching

Unlike `print()`, `file.write()` does *not* automatically start a new line. If you write twice, the words smash together. 

To force a new line inside a file, put `\n` inside your text string. It acts like pressing Enter.

**Why it matters:** `\n` lets you format text files neatly so they can be read as a list.

### Symbols

- `\n` — The invisible symbol that forces a new line.

### Example

```python
with open("note.txt", "w") as file:
    file.write("rope\nmap")
print("two lines")
```

**Output:**

```text
two lines
```

Inside the text file, it looks like:
```
rope
map
```

### Learner challenge

Write `"rope"` and `"map"` on separate file lines, then print `"two lines"` to the screen.

### Success criteria

- Put `\n` exactly between rope and map inside one quoted string.
- Produce exactly: `two lines`.

### Starter code

```python
with open("note.txt", "w") as file:
    # Write rope then map with \n.
print("two lines")
```

### Hints

- Change the note to `file.write("rope\nmap")`.
- Do not put spaces around the `\n`.

### Completion message

Put Lines in a File complete. You can format documents.

---

## Level 58: Read a Whole File

**Unit 10 · lesson · 6 minutes**

### Objective

Open a text file and read everything inside it at once.

### Teaching

To read a file, use `with open("filename.txt") as file:`. Notice there is no `"w"`. Without `"w"`, Python opens the file in read mode.

`file.read()` grabs all the text inside the file as one giant string, which you can then print.

**Why it matters:** Reading files is how you load data, save games, or config settings back into your program.

### Symbols

- `with open("filename")` — Opens for reading.
- `file.read()` — Reads all the text.

### Example

```python
with open("note.txt", "w") as file:
    file.write("trail")

with open("note.txt") as file:
    print(file.read())
```

**Output:**

```text
trail
```

### Learner challenge

Write `"trail"` to `note.txt`, then use a second `with open` to read and print the whole file.

### Success criteria

- Use a second `with open` block for reading.
- Use `print(file.read())`.
- Produce exactly: `trail`.

### Starter code

```python
with open("note.txt", "w") as file:
    file.write("trail")

# Reopen the file and print file.read().

```

### Hints

- Create a new block: `with open("note.txt") as file:`
- Indent `print(file.read())` below it.

### Completion message

Read a Whole File complete. You can retrieve saved records.

---

## Level 59: Read a File One Line at a Time

**Unit 10 · lesson · 6 minutes**

### Objective

Use a `for` loop to read a text file line by line.

### Teaching

You can use a `for` loop directly on an opened file. `for line in file:` pulls out the text one line at a time.

**Why it matters:** If a file has 10,000 lines, reading it line-by-line is much safer and uses less computer memory than grabbing it all at once.

### Symbols

- `for line in file:` — Loops through the file line by line.

### Example

```python
with open("note.txt", "w") as file:
    file.write("rope\nmap\n")

with open("note.txt") as file:
    for line in file:
        print(line)
```

**Output:**

```text
rope

map

```

Notice the extra blank lines! The `\n` in the file and `print()` both create a new line, doubling them up. We'll fix this next.

### Learner challenge

Write `"rope\nmap"` to a file, reopen it, and loop through its lines, printing them.

### Success criteria

- Loop with `for line in file:`.
- Print `line`.

### Starter code

```python
with open("note.txt", "w") as file:
    file.write("rope\nmap")

with open("note.txt") as file:
    # Loop through the lines and print them.
```

### Hints

- Indent `for line in file:` under the `with` block.
- Indent `print(line)` under the `for` loop.

### Completion message

Read One Line at a Time complete.

---

## Level 60: Remove Line Endings with strip()

**Unit 10 · lesson · 6 minutes**

### Objective

Clean up messy text lines by stripping off hidden line endings.

### Teaching

Because text file lines often have hidden `\n` characters attached to them, printing them causes double-spacing. 

You can fix this by attaching `.strip()` to the text. It scrubs off hidden line-endings and extra spaces from the edges.

**Why it matters:** Data from files is always messy. `.strip()` cleans it up so you can actually use it.

### Symbols

- `.strip()` — Scrubs hidden spaces and line endings (`\n`) off the text.

### Example

```python
line = "map\n"
print(line.strip())
```

**Output:**

```text
map
```

No extra blank line is printed.

### Learner challenge

Use `.strip()` to print the `line` variable without its hidden line ending.

### Success criteria

- Call `line.strip()` directly inside `print()`.
- Produce exactly: `map`.

### Starter code

```python
line = "map\n"
print(line)
```

### Hints

- Change `print(line)` to `print(line.strip())`.

### Completion message

Clean Text complete. Your file data is now tidy.

---

## Level 61: Checkpoint: Score Log

**Unit 10 · checkpoint · 15 minutes**

### Objective

Write scores to a file, read them back line by line, convert them, and print their total.

### Teaching

This checkpoint combines writing files, `\n`, reading line-by-line, `.strip()`, `int()`, and the accumulator `+=` pattern.

**Why it matters:** This represents a real-world task: reading messy text logs and turning them into real math totals.

### Symbols
- `file.write(f"{score}\n")` — Writes one score followed by a new-line character into the file.
- `for line in file:` — Reads one line from the open file on each loop turn.
- `int(line.strip())` — Removes the line ending, then turns the remaining number text into an integer.

### Example

```python
scores = [3, 4, 5]

with open("scores.txt", "w") as file:
    for score in scores:
        file.write(f"{score}\n")

total = 0
with open("scores.txt") as file:
    for line in file:
        clean_number = int(line.strip())
        total += clean_number

print(total)
```

**Output:**

```text
12
```

The first `with` block writes `3`, `4`, and `5` on separate lines. The second block strips each line ending, converts the text to a number, and adds the values to make `12`.

### Learner challenge

Write 3, 4, and 5 into `scores.txt`, then read them back and print their total.

### Success criteria

- Use `int(line.strip())` to convert the text back to a number.
- Produce exactly: `12`.

### Starter code

```python
scores = [3, 4, 5]

# Write scores.txt
with open("scores.txt", "w") as file:
    for score in scores:
        file.write(f"{score}\n")

total = 0
# Read scores.txt and total the lines
```

### Hints

- Open the file again: `with open("scores.txt") as file:`
- Loop through the lines: `for line in file:`
- Inside the loop, clean and convert: `value = int(line.strip())`
- Add to total: `total += value`
- Print total at the very end, unindented.

### Completion message

Score Log complete. You can successfully process text files into math.

---

## Level 62: Import a Module

**Unit 11 · lesson · 6 minutes**

### Objective

Bring extra Python tools into your program using `import`.

### Teaching

Python comes with organized toolboxes called "modules." Use `import` when your program needs the tools from one of them.

For example, `import math` makes tools such as `math.sqrt()` available while keeping their names grouped under `math`.

**Why it matters:** Modules let you reuse reliable tools instead of rebuilding every calculation yourself.

### Symbols

- `import module_name` — Unlocks a toolbox of extra instructions.

### Example

```python
import math
print(math.sqrt(9))
```

**Output:**

```text
3.0
```

`math.sqrt(9)` asks the `math` toolbox for the square root tool.

### Learner challenge

Import `math` and print the square root of 9.

### Success criteria

- Use `import math`.
- Call `math.sqrt(9)`.
- Produce exactly: `3.0`.

### Starter code

```python
import math
print(0)
```

### Hints

- Replace `0` with `math.sqrt(9)`.

### Completion message

Import complete. You have unlocked new capabilities.

---

## Level 63: Call math.sqrt()

**Unit 11 · lesson · 6 minutes**

### Objective

Use a tool from inside an imported module using a dot.

### Teaching

When you import a module like `math`, you have to type `math.` (with a dot) before the specific tool name so Python knows where to find it.

**Why it matters:** The dot system keeps names organized so your program doesn't confuse a tool called `math.sqrt` with one of your own functions.

### Symbols

- `module.tool()` — How you access a specific tool from a toolbox.

### Example

```python
import math
print(math.sqrt(16))
```

**Output:**

```text
4.0
```

### Learner challenge

Print the square root of 16 using `math.sqrt()`.

### Success criteria

- `sqrt` must be called through `math.`
- Produce exactly: `4.0`.

### Starter code

```python
import math
print(0)
```

### Hints

- Replace `0` with `math.sqrt(16)`.

### Completion message

Module Tools complete.

---

## Level 64: Round Up with math.ceil()

**Unit 11 · lesson · 6 minutes**

### Objective

Use the `math.ceil()` tool to round numbers upward.

### Teaching

`math.ceil()` stands for "ceiling". It always pushes a decimal number upward to the next whole number, no matter how small the decimal is.

**Why it matters:** If you need 4.2 cars for a trip, you can't take 0.2 cars. You must take 5 cars. `ceil()` handles this real-world math.

### Symbols

- `math.ceil()` — Rounds upward to the nearest integer.

### Example

```python
import math
print(math.ceil(4.2))
```

**Output:**

```text
5
```

### Learner challenge

Print `math.ceil(4.2)`.

### Success criteria

- Use `math.ceil()`.
- Produce exactly: `5`.

### Starter code

```python
import math
print(0)
```

### Hints

- Replace `0` with `math.ceil(4.2)`.

### Completion message

Round Up complete. You can calculate physical requirements.

---

## Level 65: Reset a Random Sequence

**Unit 11 · lesson · 6 minutes**

### Objective

Use a "seed" to make random numbers behave predictably.

### Teaching

Random results normally change from one run to the next. A seed gives Python a repeatable starting point, which is useful while you learn or test.

Call `random.seed(number)` before the random operations. In this mission, the same seed followed by the same calls produces the same number sequence each time.

**Why it matters:** Seeding is vital for testing games and programs so you can fix bugs in predictable conditions.

### Symbols

- `import random` — Unlocks random tools.
- `random.seed(7)` — Locks the random generator to a specific sequence.

### Example

```python
import random
random.seed(7)
print(random.randint(1, 6))
```

**Output:**

```text
3
```

Because of the seed `7`, the first roll will *always* be 3.

### Learner challenge

Seed `random` with `7`, then print `random.randint(1, 6)`.

### Success criteria

- Call `random.seed(7)` before the roll.
- Produce exactly: `3`.

### Starter code

```python
import random
# Seed with 7, then print one die roll.

```

### Hints

- Type `random.seed(7)`.
- On the next line type `print(random.randint(1, 6))`.

### Completion message

Seed complete. Your randomness is now controlled.

---

## Level 66: Choose a Random Whole Number

**Unit 11 · lesson · 6 minutes**

### Objective

Use `randint` to pick a random number between two boundaries.

### Teaching

`random.randint(start, stop)` stands for "random integer". It picks a random whole number. 
**Important:** Unlike `range`, `randint` includes *both* the start and stop numbers!

**Why it matters:** This is how games roll dice, pick enemy damage, or choose loot.

### Symbols

- `random.randint(1, 6)` — Picks a random number from 1 to 6 (inclusive).

### Example

```python
import random
random.seed(2)
print(random.randint(1, 6))
```

**Output:**

```text
1
```

### Learner challenge

Seed `random` with `2` and print a whole number from `1` through `6`.

### Success criteria

- The `randint` boundaries must be 1 and 6.
- Produce exactly: `1`.

### Starter code

```python
import random
random.seed(2)
print(0)
```

### Hints

- Replace `0` with `random.randint(1, 6)`.

### Completion message

Random Integer complete. The dice are ready.

---

## Level 67: Checkpoint: Expedition Planner

**Unit 11 · checkpoint · 15 minutes**

### Objective

Use `math.ceil` to calculate required trips, and `random.randint` to simulate a die roll.

### Teaching

This checkpoint combines multiple tools from different modules (`math` and `random`) in the same program.

**Why it matters:** Real programs often rely on many different toolboxes working together.

### Symbols
- `import math`, `import random` — Make the `math` and `random` toolboxes available in this program.
- `math.ceil()` — Rounds a number up to the next whole number.
- `random.seed()`, `random.randint()` — Set a repeatable random starting point, then choose an integer in a range.

### Example

```python
import math
import random

distance = 9
trips = math.ceil(distance / 4)

random.seed(7)
roll = random.randint(1, 6)

print(trips)
print(roll)
```

**Output:**

```text
3
3
```

### Learner challenge

Calculate upward trips for distance 9 in groups of 4. Then print a seeded die roll (seed 7).

### Success criteria

- Use `math.ceil(distance / 4)` to calculate trips.
- Produce exactly `3` and `3` on separate lines.

### Starter code

```python
import math
import random

distance = 9
# Calculate trips using math.ceil and print it.


# Seed with 7, roll 1 to 6, and print it.

```

### Hints

- `trips = math.ceil(distance / 4)`
- `print(trips)`
- `random.seed(7)`
- `print(random.randint(1, 6))`

### Completion message

Expedition Planner complete. You are using advanced tools.

---

## Level 68: Import One Tool

**Unit 12 · lesson · 6 minutes**

### Objective

Import a single specific tool from a module, instead of the whole toolbox.

### Teaching

If you only need one tool, you can use `from module import tool`. 
When you do this, you do *not* use the dot notation anymore. You can just type the tool name directly.

**Why it matters:** This makes your code shorter and easier to read when you use a specific tool heavily.

### Symbols

- `from statistics import mean` — Pulls out only the `mean` tool.
- `mean()` — Used directly, without `statistics.` in front of it.

### Example

```python
from statistics import mean
print(mean([2, 4, 6]))
```

**Output:**

```text
4
```

`mean()` calculates the average of a list of numbers.

### Learner challenge

Import `mean` and print the mean of the list `[2, 4, 6]`.

### Success criteria

- Use `from statistics import mean`.
- Call `mean` with the list.
- Produce exactly: `4`.

### Starter code

```python
from statistics import mean
print(0)
```

### Hints

- Replace `0` with `mean([2, 4, 6])`. Note the square brackets for the list!

### Completion message

Specific Import complete. Your code is clean and direct.

---

## Level 69: Give an Imported Tool a Short Name

**Unit 12 · lesson · 6 minutes**

### Objective

Import a tool and instantly rename it using `as`.

### Teaching

Sometimes tool names are too long or confusing. You can rename them at the exact moment you import them using `as my_name`.

**Why it matters:** This lets you customize foreign code to fit the vocabulary of your own program.

### Symbols

- `import mean as average` — Renames the tool to `average`.

### Example

```python
from statistics import mean as average
print(average([3, 5]))
```

**Output:**

```text
4
```

You can now use `average()` instead of `mean()`.

### Learner challenge

Import `mean as average` and print the `average` of the list `[3, 5]`.

### Success criteria

- Use `average(...)` after the import alias.
- Produce exactly: `4`.

### Starter code

```python
from statistics import mean as average
print(0)
```

### Hints

- Replace `0` with `average([3, 5])`.

### Completion message

Rename complete. You can adapt tools to your needs.

---

## Level 70: Combine Module Results in a Function

**Unit 12 · lesson · 6 minutes**

### Objective

Nest one module tool inside another module tool.

### Teaching

Functions process data from the inside out. You can calculate the `mean` of a list, and immediately wrap that result inside `math.ceil` to round it up in a single line of code.

**Why it matters:** Nesting functions lets you write complex transformations cleanly.

### Symbols

- `math.ceil(mean(items))` — Calculates the mean first, then rounds the result up.

### Example

```python
from statistics import mean
import math

def planned(items):
    return math.ceil(mean(items))

print(planned([2, 3, 4]))
```

**Output:**

```text
3
```

The mean of 2, 3, 4 is 3. The ceiling of 3 is 3.

### Learner challenge

Define `planned(items)` to return the upward-rounded mean of the items.

### Success criteria

- Nest `mean(items)` exactly inside `math.ceil(...)`.
- Produce exactly: `3`.

### Starter code

```python
from statistics import mean
import math

def planned(items):
    # Return ceil(mean(items)).

print(planned([2, 3, 4]))
```

### Hints

- Replace the note with `return math.ceil(mean(items))`.
- Ensure it is properly indented.

### Completion message

Combine Results complete. Your tools are working together.

---

## Level 71: Choose a Repeatable List Item

**Unit 12 · lesson · 6 minutes**

### Objective

Use a seeded random number as the position to pick an item from a list.

### Teaching

You can put `random.randint` *inside* the square brackets of a list `[ ]` to pick a random item. 
**Important:** The valid positions for a list start at 0, and end at `len(items) - 1`.

**Why it matters:** This is how programs randomly select daily tips, enemy spawns, or lottery winners.

### Symbols

- `len(items) - 1` — The index of the very last item in a list.
- `items[random.randint(...)]` — Picks a random position from the list.

### Example

```python
import random
items = ["rope", "map", "lamp"]

random.seed(1)
index = random.randint(0, len(items) - 1)
print(items[index])
```

**Output:**

```text
rope
```

Seed `1` makes the chosen index `0` for this run, and index `0` selects `"rope"` from the list.

### Learner challenge

Use a seeded random index to print one item from the `items` list.

### Success criteria

- Use `len(items) - 1` as the stop number for randint.
- Produce exactly: `rope`.

### Starter code

```python
import random
items = ["rope", "map", "lamp"]

# Seed with 1 and choose a valid index.
```

### Hints

- Type `random.seed(1)`.
- On the next line, type `print(items[random.randint(0, len(items) - 1)])`.

### Completion message

Random List Item complete. You can select elements dynamically.

---

## Level 72: Checkpoint: Mission Forecast

**Unit 12 · checkpoint · 15 minutes**

### Objective

Return multiple pieces of data from a function as a tuple.

### Teaching

A function usually returns one thing. But if you separate multiple things with commas in the `return` statement, Python automatically packs them into a tuple!

**Why it matters:** This allows a single function to deliver a complex package of results all at once.

### Symbols
- `return value1, value2` — Automatically creates a tuple `(value1, value2)`.

### Example

```python
from statistics import mean
import math
import random

def forecast(values, items):
    random.seed(1)
    
    rounded_mean = math.ceil(mean(values))
    random_item = items[random.randint(0, len(items) - 1)]
    
    return rounded_mean, random_item

print(forecast([2, 3, 4], ["rope", "map", "lamp"]))
```

**Output:**

```text
(3, 'rope')
```

The function rounds the mean to `3`, chooses `"rope"` with the seeded index, and the comma in `return` packs both results into one tuple.

### Learner challenge

Return a rounded mean and a repeatable chosen item as one tuple from the `forecast` function.

### Success criteria

- Return both results separated by a comma.
- Produce exactly: `(3, 'rope')`.

### Starter code

```python
from statistics import mean
import math
import random

def forecast(values, items):
    random.seed(1)
    # calculate rounded mean
    # calculate random item
    # return both separated by a comma

print(forecast([2, 3, 4], ["rope", "map", "lamp"]))
```

### Hints

- `rounded = math.ceil(mean(values))`
- `item = items[random.randint(0, len(items) - 1)]`
- `return rounded, item`

### Completion message

Mission Forecast complete. You are returning complex data.

---

## Level 73: Define a Class

**Unit 13 · lesson · 6 minutes**

### Objective

Define a Class blueprint using the `class` keyword.

### Teaching

Think of a class as a blueprint for building a kind of object. Each object can keep its own data and use actions defined by that blueprint.

Define a class with `class Name:`. Python programmers usually begin class names with a capital letter. If the class has no instructions yet, indent `pass` as a placeholder so the blueprint is valid.

**Why it matters:** Classes allow you to model complex things like Players, Enemies, or Vehicles, keeping their data and behavior bundled neatly together.

### Symbols

- `class Explorer:` — Defines the blueprint.
- `pass` — A placeholder that does nothing.

### Example

```python
class Explorer:
    pass

print("Explorer ready")
```

**Output:**

```text
Explorer ready
```

### Learner challenge

Define an `Explorer` class with a `pass` placeholder, and print `"Explorer ready"`.

### Success criteria

- Use `class Explorer:`.
- Indent `pass` under it.
- Produce exactly: `Explorer ready`.

### Starter code

```python
# Define the class Explorer here.

print("Explorer ready")
```

### Hints

- Type `class Explorer:`
- Indent `pass` exactly 4 spaces below it.

### Completion message

Define a Class complete. Your blueprint is drawn.

---

## Level 74: Make an Object from a Class

**Unit 13 · lesson · 6 minutes**

### Objective

Use the class blueprint to construct a real object.

### Teaching

A `class` is just a blueprint. To actually build the object, you call the class name followed by parentheses `()`, exactly like calling a function. 

This constructs a new object, which you can store in a variable.

**Why it matters:** You can use one blueprint to build hundreds of unique objects (like 100 different enemies in a game).

### Symbols

- `Explorer()` — Triggers the blueprint and builds a new object.

### Example

```python
class Explorer:
    pass

scout = Explorer()
print("Explorer")
```

**Output:**

```text
Explorer
```

`scout` is now a real object built from the `Explorer` blueprint.

### Learner challenge

Make an object from `Explorer`, store it in `scout`, and print its class name text.

### Success criteria

- Call the class name with parentheses `Explorer()`.
- Store it in `scout`.

### Starter code

```python
class Explorer:
    pass

# Make scout from Explorer below.

print("Explorer")
```

### Hints

- Type `scout = Explorer()`.

### Completion message

Make an Object complete. Your blueprint has become a reality.

---

## Level 75: Run Setup with \_\_init\_\_

**Unit 13 · lesson · 6 minutes**

### Objective

Use `__init__` to automatically run code exactly when an object is built.

### Teaching

`__init__` is the setup step for a new object. When you construct an object, Python calls this special method automatically before you use the object.

In the instance methods used in this course, the first parameter is `self`. It means "this object" and lets the setup code store data on the object being built.

**Why it matters:** `__init__` is where you set up the starting stats and data for a new object (like starting health = 100).

### Symbols

- `def __init__(self):` — The setup function that runs automatically.
- `self` — The object itself.

### Example

```python
class Explorer:
    def __init__(self):
        print("ready")

Explorer()
```

**Output:**

```text
ready
```

Notice we never typed `Explorer.__init__()`. Just typing `Explorer()` triggered the setup function automatically.

### Learner challenge

Make `Explorer` print `"ready"` from inside `__init__` when a new object is constructed.

### Success criteria

- `__init__` must receive `self` as its parameter.
- Produce exactly: `ready`.

### Starter code

```python
class Explorer:
    def __init__(self):
        # Print ready.
        pass

Explorer()
```

### Hints

- Replace `pass` with `print("ready")`.
- Keep it indented exactly 8 spaces (4 spaces inside the class, 4 more inside the function).

### Completion message

Setup with init complete. Your objects now initialize themselves.

---

## Level 76: Store Data on an Object

**Unit 13 · lesson · 6 minutes**

### Objective

Use `self` to attach data directly to the object.

### Teaching

Variables inside a function disappear when the function ends. But if you attach a variable to `self` (like `self.name = "Mia"`), the object holds onto that data permanently. 

Data attached to an object is called an "attribute".

**Why it matters:** This is how an object remembers who it is and what stats it has as the program runs.

### Symbols

- `self.name` — Attaches the `name` data directly to the object.

### Example

```python
class Explorer:
    def __init__(self, name):
        self.name = name

scout = Explorer("Mia")
print(scout.name)
```

**Output:**

```text
Mia
```

The string `"Mia"` is passed into the `name` parameter, and then glued permanently to the object using `self.name = name`.

### Learner challenge

Store `name` on a new Explorer inside `__init__`, and print it from `scout`.

### Success criteria

- Assign `self.name = name` inside `__init__`.
- Produce exactly: `Mia`.

### Starter code

```python
class Explorer:
    def __init__(self, name):
        # Store name on self.
        pass

scout = Explorer("Mia")
print(scout.name)
```

### Hints

- Replace `pass` with `self.name = name`.

### Completion message

Store Data complete. Your objects now have memories.

---

## Level 77: Read Data from an Object

**Unit 13 · lesson · 6 minutes**

### Objective

Look up an object's stored data using a dot.

### Teaching

Once an object has data glued to it (like `self.name`), you can read that data from outside the class by using the object's variable name, a dot `.`, and the attribute name. 

**Why it matters:** This allows the rest of your program to interact with the object's data.

### Symbols

- `scout.name` — Reads the `name` attribute belonging to the `scout` object.

### Example

```python
class Explorer:
    def __init__(self, name):
        self.name = name

scout = Explorer("Mia")
print(scout.name)
```

**Output:**

```text
Mia
```

### Learner challenge

Construct `Mia` as an `Explorer` and print her name using dot access.

### Success criteria

- Use the dot between `scout` and `name`.
- Produce exactly: `Mia`.

### Starter code

```python
class Explorer:
    def __init__(self, name):
        self.name = name

# Construct scout and print the name.

```

### Hints

- Type `scout = Explorer("Mia")`.
- Type `print(scout.name)` on the next line.

### Completion message

Read Data complete. You can inspect object properties.

---

## Level 78: Checkpoint: Explorer Card Class

**Unit 13 · checkpoint · 15 minutes**

### Objective

Build a class that accepts and stores multiple pieces of data, and print a formatted card.

### Teaching

This checkpoint combines `class`, `__init__`, multiple parameters, `self` attributes, and f-strings.

**Why it matters:** Setting up objects with multiple stats is how you begin building real applications.

### Symbols
- `def __init__(self, param1, param2):` — Runs when an object is created and receives the starting values.
- `self.attr1 = param1` — Saves one starting value as data on this specific object.
- `object.attr1` — Reads a value that was stored on an object.

### Example

```python
class Explorer:
    def __init__(self, name, role):
        self.name = name
        self.role = role

scout = Explorer("Mia", "scout")
print(f"{scout.name}: {scout.role}")
```

**Output:**

```text
Mia: scout
```

### Learner challenge

Build an `Explorer` that stores `name` and `role`. Construct `"Mia"` the `"scout"`, and print her formatted card.

### Success criteria

- Give `__init__` three things: `self`, `name`, and `role`.
- Store both on `self`.
- Produce exactly: `Mia: scout`.

### Starter code

```python
class Explorer:
    # Set up __init__ to store name and role.
    pass

# Make Mia the scout and print the card.
```

### Hints

- `def __init__(self, name, role):`
- `self.name = name`
- `self.role = role`
- `scout = Explorer("Mia", "scout")`
- `print(f"{scout.name}: {scout.role}")`

### Completion message

Explorer Card Class complete. You have mastered data objects.

---

## Level 79: Give an Object a Method

**Unit 14 · lesson · 6 minutes**

### Objective

Add a custom function inside a class so the object can take action.

### Teaching

A function placed inside a class is called a "method". Methods define what an object can *do*. 
**Important:** Just like `__init__`, every method must have `self` as its first parameter so the object knows it is talking to itself.

**Why it matters:** Objects shouldn't just hold data; they should perform actions related to that data (like a Player object having a `.jump()` method).

### Symbols

- `def signal(self):` — A method belonging to the class.
- `Explorer().signal()` — Calls the method on the object.

### Example

```python
class Explorer:
    def signal(self):
        return "ready"

print(Explorer().signal())
```

**Output:**

```text
ready
```

### Learner challenge

Give `Explorer` a `signal(self)` method that returns `"ready"`.

### Success criteria

- `signal` must receive `self` first.
- Produce exactly: `ready`.

### Starter code

```python
class Explorer:
    def signal(self):
        # Return ready.
        pass

print(Explorer().signal())
```

### Hints

- Replace `pass` with `return "ready"`.

### Completion message

Method complete. Your objects can now take action.

---

## Level 80: Give a Method More Information

**Unit 14 · lesson · 6 minutes**

### Objective

Give a method a parameter so it can accept data from the outside.

### Teaching

Methods can take parameters just like normal functions. The parameter goes *after* `self`. 
When you call the method later, you don't provide data for `self` (Python does that invisibly). You only provide data for the other parameters.

**Why it matters:** Methods need outside information to do their jobs properly.

### Symbols

- `def greet(self, name):` — A method that accepts a `name`.
- `.greet("Mia")` — Calls the method. Notice you only provide `"Mia"`, not `self`.

### Example

```python
class Explorer:
    def greet(self, name):
        return f"Hello, {name}"

print(Explorer().greet("Mia"))
```

**Output:**

```text
Hello, Mia
```

### Learner challenge

Make `greet(self, name)` return an f-string `"Hello, Mia"`.

### Success criteria

- Put `name` after `self` in the method parameters.
- Produce exactly: `Hello, Mia`.

### Starter code

```python
class Explorer:
    def greet(self, name):
        # Return a greeting.
        pass

print(Explorer().greet("Mia"))
```

### Hints

- Replace `pass` with `return f"Hello, {name}"`.

### Completion message

Method Parameters complete. Your objects can interact with the world.

---

## Level 81: Return Data from a Method

**Unit 14 · lesson · 6 minutes**

### Objective

Use a method to retrieve data stored on `self`.

### Teaching

A method can look at the object's own data by using `self.`. This allows methods to calculate or return things based on the object's hidden stats.

**Why it matters:** It is better to ask an object for its data using a method rather than digging into its attributes directly from the outside.

### Symbols

- `return self.name` — The method looks at its own stored `name` and returns it.

### Example

```python
class Explorer:
    def __init__(self, name):
        self.name = name
        
    def label(self):
        return self.name

print(Explorer("Mia").label())
```

**Output:**

```text
Mia
```

### Learner challenge

Make the `label()` method return the object's stored name.

### Success criteria

- Use `return self.name`.
- Produce exactly: `Mia`.

### Starter code

```python
class Explorer:
    def __init__(self, name):
        self.name = name
        
    def label(self):
        # Return the stored name.
        pass

print(Explorer("Mia").label())
```

### Hints

- Replace `pass` with `return self.name`.

### Completion message

Return Data complete. Objects can report their status.

---

## Level 82: Change an Object's State

**Unit 14 · lesson · 6 minutes**

### Objective

Use a method to update an object's internal data using `+=`.

### Teaching

Methods can change the data stored on `self`. If an object has a `self.count` that starts at 0, a method can use `self.count += 1` to increase it. 

When an object's internal data changes, we say its "state" has changed.

**Why it matters:** This is exactly how hit points, inventory limits, and score counters work in games.

### Symbols

- `self.count += 1` — Changes the object's internal state.

### Example

```python
class Pack:
    def __init__(self):
        self.count = 0
        
    def add(self):
        self.count += 1

pack = Pack()
pack.add()
print(pack.count)
```

**Output:**

```text
1
```

The object started at 0, but calling `.add()` changed its internal state to 1.

### Learner challenge

Start a `Pack` count at 0, write the `add` method, call it once, and print the count.

### Success criteria

- Update `self.count` inside `add()`.
- Produce exactly: `1`.

### Starter code

```python
class Pack:
    def __init__(self):
        self.count = 0
        
    def add(self):
        # Increase self.count by 1
        pass

pack = Pack()
pack.add()
print(pack.count)
```

### Hints

- Inside `add(self):`, replace `pass` with `self.count += 1`.

### Completion message

Change State complete. Your objects are alive and changing.

---

## Level 83: Keep Objects Independent

**Unit 14 · lesson · 6 minutes**

### Objective

Prove that two objects built from the same class do not share data.

### Teaching

When you build two objects from the same class, they are completely separate. If you change `self.count` on object A, object B is totally unaffected. They have independent state.

**Why it matters:** If you have 5 enemies, hitting Enemy A should not lower the health of Enemy B.

### Symbols

- `a = Pack()` — Creates one new `Pack` object and stores it in `a`.
- `b = Pack()` — Two entirely separate objects.

### Example

```python
class Pack:
    def __init__(self):
        self.count = 0
    def add(self):
        self.count += 1

a = Pack()
b = Pack()

a.add()

print(a.count)
print(b.count)
```

**Output:**

```text
1
0
```

Only `a` was changed. `b` remained at 0.

### Learner challenge

Create two packs `a` and `b`, add to only the first pack, and print their counts.

### Success criteria

- Call `.add()` only on `a`.
- Produce exactly: `1`, then `0` on the next line.

### Starter code

```python
class Pack:
    def __init__(self):
        self.count = 0
    def add(self):
        self.count += 1

# Make a and b, update only a, and print both counts.

```

### Hints

- Copy the bottom block from the example exactly.

### Completion message

Independent State complete. Your objects stand alone.

---

## Level 84: Checkpoint: Quest Pack Class

**Unit 14 · checkpoint · 15 minutes**

### Objective

Build a class that manages an internal list of items using methods.

### Teaching

This checkpoint combines `class`, `__init__`, methods, lists, `.append()`, and `len()`.

**Why it matters:** Managing lists inside objects is how real inventories, shopping carts, and databases are built.

### Symbols
- `self.items = []` — Creates an empty item list that belongs to this one pack object.
- `self.items.append(item)` — Adds the received item to this pack's list.
- `len(self.items)` — Counts the items currently stored in this pack.

### Example

```python
class QuestPack:
    def __init__(self):
        self.items = []
        
    def add(self, item):
        self.items.append(item)
        
    def total(self):
        return len(self.items)

pack = QuestPack()
pack.add("rope")
print(pack.total())
```

**Output:**

```text
1
```

### Learner challenge

Build `QuestPack` with an `add(item)` method and a `total()` method. Add `"rope"` and print `1`.

### Success criteria

- Use `self.items.append(item)` inside the `add` method.
- Return `len(self.items)` from the `total` method.
- Produce exactly: `1`.

### Starter code

```python
class QuestPack:
    def __init__(self):
        self.items = []
        
    def add(self, item):
        pass
        
    def total(self):
        pass

pack = QuestPack()
pack.add("rope")
print(pack.total())
```

### Hints

- Replace the first `pass` with `self.items.append(item)`.
- Replace the second `pass` with `return len(self.items)`.

### Completion message

Quest Pack Class complete. You have built a fully functional inventory object.

---

## Level 85: Project: Parse Quantities

**Unit 15 · project · 12 minutes**

### Objective

Build a function that safely converts text to a number and guarantees it is positive.

### Teaching

This starts our final project. We will build it in stages. First, we need a safe parser. It must catch `ValueError` during conversion, AND use an early return if the number is `0` or negative.

**Why it matters:** Building large programs requires writing solid, safe utility functions first.

### Symbols
- `try / except ValueError` — Attempts the conversion and returns a safe answer if the text is not a number.
- `if value <= 0:` — Rejects zero and negative numbers after a successful conversion.

### Example

```python
def parse_quantity(text):
    try:
        value = int(text)
    except ValueError:
        return "invalid"
        
    if value <= 0:
        return "invalid"
        
    return value

print(parse_quantity("3"))
```

**Output:**

```text
3
```

### Learner challenge

Build `parse_quantity(text)` that returns a positive integer or `"invalid"`.

### Success criteria

- Guard the conversion with `try/except`.
- Guard the boundary with `if value <= 0:`.
- Produce exactly: `3`.

### Starter code

```python
def parse_quantity(text):
    # Convert safely and reject non-positive values.
    pass

print(parse_quantity("3"))
```

### Hints

- Copy the function body from the example perfectly. It handles conversion and boundary checks separately.

### Completion message

Parse Quantities complete. Step 1 of the final project is secure.

---

## Level 86: Project: Build QuestPack

**Unit 15 · project · 12 minutes**

### Objective

Add the `QuestPack` class below your parser.

### Teaching

In larger scripts, you define your utility functions at the top, and your classes below them. 

**Why it matters:** Organizing code logically helps you assemble large projects.

### Example

```python
# (parse_quantity function is here)

class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

pack = QuestPack()
pack.add("rope")
print(pack.total())
```

**Output:**

```text
1
```

### Learner challenge

Keep the parser code from the previous level, and add the `QuestPack` class below it. Test it by adding `"rope"`.

### Success criteria

- Keep the earlier parser code intact.
- Add the `QuestPack` class.
- Produce exactly: `1`.

### Starter code

```python
def parse_quantity(text):
    try:
        value = int(text)
    except ValueError:
        return "invalid"
    if value <= 0:
        return "invalid"
    return value

# Add the QuestPack class and test it below.

```

### Hints

- Copy the `QuestPack` class and test code exactly from Level 84 or the example above.

### Completion message

Build QuestPack complete. Step 2 of the final project is ready.

---

## Level 87: Project: Load Entries

**Unit 15 · project · 12 minutes**

### Objective

Build a loader function that processes messy text lines and adds them to a `QuestPack`.

### Teaching

Our loader needs to loop through lines, `.strip()` them, and use an `if` statement to skip empty blank lines. If a line has text, it gets added to the `pack`.

**Why it matters:** Real data has blank lines. Your logic must filter them out.

### Symbols
- `value = line.strip()` — Removes surrounding spaces and line endings, then stores the cleaned text.
- `if value:` — In Python, an empty string `""` evaluates to `False`. A string with text is `True`.

### Example

```python
def load_entries(lines, pack):
    for line in lines:
        value = line.strip()
        if value:  # Skips empty lines!
            pack.add(value)

class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

pack = QuestPack()
load_entries(["rope\n", "", "map\n"], pack)
print(pack.total())
```

**Output:**

```text
2
```

The empty string `""` is skipped, leaving 2 items.

### Learner challenge

Add the `load_entries(lines, pack)` function to your project code. Test it with the list `["rope\n", "", "map\n"]`.

### Success criteria

- Keep your class code.
- Add `load_entries`.
- Produce exactly: `2`.

### Starter code

```python
class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

# Add load_entries function here.

# Test it here.
```

### Hints

- Write `def load_entries(lines, pack):` above or below the class.
- Use `for line in lines:` and `value = line.strip()`.
- Check `if value:` before doing `pack.add(value)`.
- Replicate the test from the example exactly.

### Completion message

Load Entries complete. Step 3 of the final project handles messy data.

---

## Level 88: Project: Save a Report

**Unit 15 · project · 12 minutes**

### Objective

Write a formatted final report to a text file and print it to the screen.

### Teaching

For the final stage, we will write a specific string to a file using `with open` and `\n`, and print the exact same string to the screen without the `\n`.

**Why it matters:** Generating output is the final goal of most data processing programs.

### Symbols
- `with open("report.txt", "w")` — Opens `report.txt` for writing and gives the open file the name `file`.
- `file.write()` — Puts the text you provide into the open file.

### Example

```python
with open("report.txt", "w") as file:
    file.write("Items: 2\n")
print("Items: 2")
```

**Output:**

```text
Items: 2
```

### Learner challenge

Write the string `"Items: 2\n"` to `report.txt`, and print `"Items: 2"` to the screen.

### Success criteria

- Use `with open`.
- Produce exactly: `Items: 2`.

### Starter code

```python
# Write the report to a file and print it.

```

### Hints

- This level just tests the output stage. 
- Use `with open("report.txt", "w") as file:`
- `file.write("Items: 2\n")`
- Unindent, then `print("Items: 2")`.

### Completion message

Save a Report complete. Output generation is ready.

---

## Level 89: Final Checkpoint: Quest Pack Tracker

**Unit 15 · final · 30 minutes**

### Objective

Combine everything! Parse quantities, load items into a QuestPack, and write the final report.

### Teaching

Now you will connect the parser, the class, and the file writer so they work as one program. Programmers call this "orchestration": small working pieces are joined in a deliberate order.

**Why it matters:** You have now built a complete software pipeline from scratch.

### Example

```python
def parse_quantity(text):
    try:
        value = int(text)
    except ValueError:
        return "invalid"
    if value <= 0:
        return "invalid"
    return value

class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

# Orchestration:
pack = QuestPack()
pack.add("rope")
pack.add("map")

with open("report.txt", "w") as file:
    file.write(f"Items: {pack.total()}\n")
    
print(f"Items: {pack.total()}")
```

**Output:**

```text
Items: 2
```

### Learner challenge

Combine the parser, `QuestPack` class, and report writer so the tracker calculates the total and prints `"Items: 2"`.

### Success criteria

- Include the `parse_quantity` function.
- Include the `QuestPack` class.
- Create a `pack`, add `"rope"` and `"map"`.
- Open `report.txt` for writing and write `Items: {pack.total()}\n`.
- Print `Items: {pack.total()}`.
- Produce exactly: `Items: 2`.

### Starter code

```python
# 1. Paste parse_quantity here.

# 2. Paste QuestPack class here.

# 3. Create pack, add items, write to file, and print total.
```

### Hints

- Copy the pieces carefully from previous levels.
- Make sure indentation is exactly 4 spaces everywhere.
- Use `f"Items: {pack.total()}\n"` inside `file.write()`.

### Completion message

Final Checkpoint: Quest Pack Tracker complete! You have completed the Python foundations trail and built a full data pipeline. Congratulations!

---

## Level 90: Split a Delimited Record

### Objective

Turn one comma-delimited text record into separate fields with `split(",")`.

### Teaching

Think of the separator as a cut mark inside a piece of text. `text.split(separator)` cuts at each matching mark and returns the surrounding pieces as a list.

The separator is not kept, and the original text does not change. For example, splitting `"north|4"` at `"|"` makes `["north", "4"]`.

**Why it matters:** Real data often arrives as one line that must be separated
before each field can be cleaned or converted.

### Symbols

- `text.split(",")` — make a list by cutting text at every comma.
- `fields[0]` — read the first field from the resulting list.

### Example

```python
row = "River|4"
parts = row.split("|")
print(parts[0])
print(parts[1])
```

**Output:**

```text
River
4
```

The vertical bar is the boundary, so it disappears while the two surrounding
pieces keep their order.

### Learner challenge

Split `"Pine,7"` at its comma. Print `Pine`, then print `7`.

### Success criteria

- Store `"Pine,7"` in `record`.
- Call `record.split(",")` exactly once.
- Print the first and second fields in order.
- Produce exactly `Pine` and `7` on separate lines.

### Starter code

```python
record = "Pine,7"
# Split record at the comma, then print both fields.
```

### Hints

- The separator argument is the quoted comma `","`.
- Save the returned list in a name such as `fields`.
- List positions start at 0, so the two positions are 0 and 1.

### Completion message

Split a Delimited Record complete! One packed line is now two usable fields.

---

## Level 91: Clean Fields After Splitting

### Objective

Remove unwanted surrounding spaces from fields after splitting a record.

### Teaching

Splitting finds boundaries, but it does not clean the pieces. Call `strip()` on
each selected field after `split()` so spaces around a value do not become part
of the data.

**Why it matters:** Human-authored data commonly contains inconsistent spaces.

### Symbols

- `fields[0].strip()` — select one field, then return a cleaned copy.

### Example

```python
row = " River | 4 "
parts = row.split("|")
print(parts[0].strip())
print(parts[1].strip())
```

**Output:**

```text
River
4
```

The split happens first; each `strip()` then removes spaces at the ends.

### Learner challenge

Split `" Pine , 7 "`, clean both fields, and print `Pine` then `7`.

### Success criteria

- Split the record at its comma.
- Call `strip()` on both selected fields.
- Produce exactly `Pine` and `7` on separate lines.

### Starter code

```python
record = " Pine , 7 "
# Split the record and strip each field before printing.
```

### Hints

- Save `record.split(",")` before cleaning.
- Clean `fields[0]` and `fields[1]` separately.
- Print the cleaned names, not the original padded text.

### Completion message

Clean Fields After Splitting complete! Your fields are ready for real work.

---

## Level 92: Convert a Numeric Field Safely

### Objective

Convert a text field to an integer without letting invalid text stop the program.

### Teaching

A field produced by `split()` is still text. A small conversion function can
try `int(field)` and return a predictable fallback when `ValueError` occurs.

**Why it matters:** An automation should handle one bad field instead of
crashing halfway through a batch.

### Symbols

- `return int(field)` — convert and send back a valid number.
- `except ValueError:` — handle text that cannot become an integer.

### Example

```python
def safe_number(field):
    try:
        return int(field)
    except ValueError:
        return -1

print(safe_number("4"))
```

**Output:**

```text
4
```

The valid text converts in the `try` block, so the fallback is not used.

### Learner challenge

Define `safe_score(field)` to return an integer or `0`, then print the result for `"7"`.

### Success criteria

- Define `safe_score` with one parameter.
- Keep `int(field)` inside `try`.
- Return `0` from `except ValueError`.
- Produce exactly `7`.

### Starter code

```python
def safe_score(field):
    return 0

print(safe_score("7"))
```

### Hints

- Both branches should use `return`.
- The conversion belongs inside the `try` block.
- The exception name is `ValueError`.

### Completion message

Convert a Numeric Field Safely complete! Bad text can no longer stop the batch.

---

## Level 93: Skip Invalid Records

### Objective

Use a safe conversion result to include valid records and ignore invalid ones.

### Teaching

Filtering means keeping only values that meet a rule. Convert each field, then
put the accumulator update inside `if value > 0:` so the fallback is skipped.

**Why it matters:** Automated summaries should be based on accepted records,
not error placeholders.

### Symbols

- `if value > 0:` — open the path only for a valid positive value.

### Example

```python
values = [3, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
print(total)
```

**Output:**

```text
8
```

The zero does not enter the indented update.

### Learner challenge

Safely convert `"7"`, `"bad"`, and `"4"`, add only positive values, and print `11`.

### Success criteria

- Visit every field with a loop.
- Call the safe converter for each field.
- Update the total only when the result is positive.
- Produce exactly `11`.

### Starter code

```python
fields = ["7", "bad", "4"]
total = 0
# Reuse safe_score, skip invalid values, and print the total.
```

### Hints

- Define or reuse `safe_score` before the loop.
- Store each conversion result in `value`.
- Indent `total += value` under the `if`.

### Completion message

Skip Invalid Records complete! Your summary now excludes unusable data.

---

## Level 94: Collect Clean Values

### Objective

Build separate lists of cleaned names and converted scores from text records.

### Teaching

One loop can turn every raw record into clean, useful values. On each turn, split the record once, clean both fields, convert the number, and append the results to the matching lists.

Programmers call this a "transformation" because the data changes from a raw form into a form the next step can use.

**Why it matters:** Separating raw input from clean values makes later summaries
easier to reason about.

### Symbols

- `names.append(...)` — add one cleaned name to the output list.

### Example

```python
rows = [" North | 3 ", " East | 5 "]
directions = []
for row in rows:
    parts = row.split("|")
    directions.append(parts[0].strip())
print(directions)
```

**Output:**

```text
['North', 'East']
```

Each raw row contributes one clean direction.

### Learner challenge

Transform two name-score records into `['Pine', 'River']` and `[7, 4]`.

### Success criteria

- Loop over both records.
- Split each record once.
- Strip both selected fields.
- Convert the score with `int()` before appending.
- Print the two exact lists.

### Starter code

```python
records = [" Pine , 7 ", " River , 4 "]
names = []
scores = []
# Split, clean, and append each record.
print(names)
print(scores)
```

### Hints

- Create `fields` inside the loop.
- Append the cleaned name to `names`.
- Append `int(fields[1].strip())` to `scores`.

### Completion message

Collect Clean Values complete! Raw records have become dependable lists.

---

## Level 95: Summarize Count and Total

### Objective

Track how many clean values were processed and their combined total.

### Teaching

Two accumulators can change during the same loop. `count` increases by one for
every accepted score, while `total` increases by the score itself.

**Why it matters:** Count and total are the foundation for many data summaries.

### Symbols

- `count += 1` — record one processed value.
- `total += score` — add the current value to the running total.

### Example

```python
distances = [2, 3]
count = 0
total = 0
for distance in distances:
    count += 1
    total += distance
print(count)
print(total)
```

**Output:**

```text
2
5
```

Both accumulators update once per loop visit, but by different amounts.

### Learner challenge

Summarize `[7, 4, 9]` and print `Count: 3` then `Total: 20`.

### Success criteria

- Start both accumulators at 0.
- Update both inside one loop.
- Print the labelled count and total exactly.

### Starter code

```python
scores = [7, 4, 9]
count = 0
total = 0
# Update both summaries in one loop, then print them.
```

### Hints

- Visit each value in `scores`.
- Add 1 to count on every visit.
- Add the current score to total on every visit.

### Completion message

Summarize Count and Total complete! You can measure a clean data set.

---

## Level 96: Calculate a Safe Average

### Objective

Calculate an average while safely handling an empty data set.

### Teaching

Average is `total / count`, but division by zero fails. A guard clause returns
`0` when the count is zero before Python reaches the division.

**Why it matters:** Automations must also behave predictably when there is no data.

### Symbols

- `if count == 0:` — detect the empty-data boundary.
- `total / count` — calculate the average after the guard.

### Example

```python
def average_or_zero(total, count):
    if count == 0:
        return 0
    return total / count

print(average_or_zero(12, 3))
```

**Output:**

```text
4.0
```

The nonzero count reaches the division path.

### Learner challenge

Define `safe_average(total, count)` and print `5.0` for total 20 and count 4.

### Success criteria

- Define a two-parameter function.
- Return `0` when count equals zero.
- Otherwise return `total / count`.
- Produce exactly `5.0`.

### Starter code

```python
def safe_average(total, count):
    return 0

print(safe_average(20, 4))
```

### Hints

- Put the zero check first.
- Indent the fallback return under the `if`.
- Keep the division in a separate final return.

### Completion message

Calculate a Safe Average complete! Empty and non-empty summaries are both safe.

---

## Level 97: Build a Summary Record

### Objective

Store related summary values together in a dictionary.

### Teaching

A summary dictionary labels each derived value. The labels make the report
self-describing and let later code retrieve values by meaning instead of position.

**Why it matters:** Named summary fields are easier to format, inspect, and extend.

### Symbols

- `{"count": 3}` — store a summary value under a meaningful key.

### Example

```python
summary = {"stops": 2, "distance": 5}
for key, value in summary.items():
    print(f"{key}: {value}")
```

**Output:**

```text
stops: 2
distance: 5
```

The loop visits each labelled result in insertion order.

### Learner challenge

Build and print a summary with count 3, total 18, and average 6.

### Success criteria

- Create one dictionary with the three required keys.
- Use `summary.items()` to visit key-value pairs.
- Produce the exact three labelled lines.

### Starter code

```python
summary = {}
# Add count 3, total 18, and average 6, then print every pair.
```

### Hints

- Put quoted keys before each colon.
- Keep the keys in count, total, average order.
- Unpack `key, value` from `summary.items()`.

### Completion message

Build a Summary Record complete! Your metrics now carry their own labels.

---

## Level 98: Format a Text Report

### Objective

Turn a summary dictionary into one deterministic multi-line string.

### Teaching

A formatting function keeps presentation separate from calculation. It reads
the summary keys and returns one string with `\n` between report lines.

**Why it matters:** The same returned report can be printed, saved, or tested.

### Symbols

- `\n` — place the next part of a string on a new line.
- `summary["count"]` — retrieve a labelled metric for formatting.

### Example

```python
def route_report(summary):
    return f"Stops: {summary['stops']}\nMiles: {summary['miles']}"

print(route_report({"stops": 2, "miles": 5}))
```

**Output:**

```text
Stops: 2
Miles: 5
```

The function returns the report; the caller decides to print it.

### Learner challenge

Define `format_report(summary)` and print count 3, total 18, and average 6.

### Success criteria

- Define `format_report` with one parameter.
- Return one string containing all three labelled values.
- Put `\n` between the lines.
- Produce the exact three-line report.

### Starter code

```python
def format_report(summary):
    return ""

summary = {"count": 3, "total": 18, "average": 6}
print(format_report(summary))
```

### Hints

- Use an f-string so dictionary values enter the report.
- Retrieve each value with its quoted key.
- Return the string instead of printing inside the function.

### Completion message

Format a Text Report complete! One summary can now travel to any destination.

---

## Level 99: Project: Automate a Data Report

### Objective

Read score lines, calculate count and total, then write and print one report.

### Teaching

Think of an automation pipeline as an assembly line for data. Each stage has one job, and its result moves to the next stage.

Here the stages are source, transform, and destination: read each line, clean and convert it, update the summary, format one report, then send that same report to a file and the console.

**Why it matters:** Keeping stages explicit makes an automation easier to test
and repair.

### Symbols

- `with open(...):` — bound one file stage safely.

### Example

```python
with open("distances.txt", "w") as file:
    file.write("2\n3\n")

total = 0
with open("distances.txt") as file:
    for line in file:
        total += int(line.strip())

print(f"Distance: {total}")
```

**Output:**

```text
Distance: 5
```

The program reads `2` and `3` from the file, converts both lines to numbers, adds them to `5`, and prints one distance report.

### Learner challenge

Read three scores, calculate count 3 and total 18, save `report.txt`, and print the same report.

### Success criteria

- Read score lines with a `with` block and loop.
- Strip and convert every score line.
- Calculate count and total.
- Write the report with a separate `with` block.
- Print exactly `Count: 3` and `Total: 18`.

### Starter code

```python
# Build the scores.txt -> summary -> report.txt automation pipeline.
```

### Hints

- Create deterministic score data before reading it.
- Update count and total inside the read loop.
- Store the formatted report before writing and printing it.

### Completion message

Automate a Data Report complete! Your first full data pipeline runs end to end.

---

## Level 100: Final Checkpoint: Trail Report Automation

### Objective

Combine safe calculation, summary formatting, and file output in one final automation.

### Teaching

The final checkpoint connects small pieces, each with one clear job. The average function handles its boundary, the loop calculates the summary, and the last stage writes the same report the learner can inspect.

Joining those working pieces in a deliberate order is called "orchestration."

**Why it matters:** Reliable automation comes from understandable pieces joined
in a deliberate order.

### Symbols

- `report = ...` — keep one authoritative report value for every destination.

### Example

```python
def safe_average(total, count):
    if count == 0:
        return 0
    return total / count

values = [2, 4]
total = 0
for value in values:
    total += value
print(f"Average: {safe_average(total, len(values))}")
```

**Output:**

```text
Average: 3.0
```

The loop adds `2` and `4` to make `6`; `len(values)` supplies the count `2`; and `safe_average` returns `3.0` without writing the checkpoint report.

### Learner challenge

Finish the Trail report automation so it prints and saves count 3, total 18, and average 6.0.

### Success criteria

- Define and use `safe_average`.
- Calculate the total from `[5, 6, 7]`.
- Build one report containing count, total, and average.
- Write that report to `trail-report.txt`.
- Print the identical report.
- Produce exactly the required three lines.

### Starter code

```python
# Keep the Level 99 pipeline and add the safe average stage.
```

### Hints

- Calculate the average after the total loop.
- Use `len(scores)` for the count.
- Write and print the same `report` name.

### Completion message

Trail Report Automation complete! You finished 100 Trailcraft levels and built a dependable local automation pipeline.
