with open("scores.txt", "w") as file:
    file.write("7\n4\n7\n")

total = 0
count = 0
with open("scores.txt") as file:
    for line in file:
        total += int(line.strip())
        count += 1

report = f"Count: {count}\nTotal: {total}"
with open("report.txt", "w") as file:
    file.write(report)
print(report)
