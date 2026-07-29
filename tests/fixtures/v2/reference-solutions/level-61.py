scores = [3, 4, 5]
with open("scores.txt", "w") as file:
    for score in scores:
        file.write(f"{score}\n")
total = 0
with open("scores.txt") as file:
    for line in file:
        total += int(line.strip())
print(total)
