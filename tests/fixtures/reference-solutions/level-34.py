total = 0

with open("scores.txt") as file:
    for line in file:
        total += int(line.strip())

print(total)
