name = input()
age = int(input())
if age < 13:
    print(f"{name}: apprentice")
elif age < 18:
    print(f"{name}: scout")
else:
    print(f"{name}: explorer")
