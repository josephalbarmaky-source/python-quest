export default {
  13: ['tokens = int(input("How many trail tokens? "))\nprint(tokens)'],
  14: ['word = input("Which trail word? ")\nprint(word == "rope")'],
  15: [
    'age = int(input("How old are you? "))\npass_word = input("Do you have a pass? ")\nprint(age >= 21 and pass_word == "yes")\nprint(age < 18 or pass_word != "yes")',
  ],
  16: [
    'answer = input("Are you ready? ")\nif answer == "yes":\n    print("Open")\nprint("Closed")',
  ],
  17: [
    'score = int(input("What is your score? "))\nif score < 10:\n    print("low")\nelif score < 20:\n    print("middle")\nelse:\n    print("high")',
  ],
  18: [
    'name = input("What is your name? ")\nage = int(input("How old are you? "))\nif age < 9:\n    print(f"{name}: apprentice")\nelif age < 18:\n    print(f"{name}: scout")\nelse:\n    print(f"{name}: explorer")',
  ],
};
