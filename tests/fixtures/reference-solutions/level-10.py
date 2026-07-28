name = input()
age = int(input())
rank = ""

if age < 13:
    rank = "apprentice"
elif age < 18:
    rank = "scout"
else:
    rank = "explorer"

print(f"{name}: {rank}")
