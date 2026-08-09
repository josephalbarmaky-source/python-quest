age = int(input("How old are you? "))
pass_word = input("Do you have a pass? ")
print(age >= 18 and pass_word == "yes")
print(age < 18 or pass_word != "yes")
