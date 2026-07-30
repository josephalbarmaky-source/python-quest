name = input("What is your name? ")
age = int(input("How old are you? "))
if age < 13:
    print(f"{name}: apprentice")
elif age < 18:
    print(f"{name}: scout")
else:
    print(f"{name}: explorer")
