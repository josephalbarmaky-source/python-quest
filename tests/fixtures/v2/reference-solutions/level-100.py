def safe_average(total, count):
    if count == 0:
        return 0
    return total / count


scores = [5, 6, 7]
total = 0
for score in scores:
    total += score
average = safe_average(total, len(scores))
report = f"Count: {len(scores)}\nTotal: {total}\nAverage: {average}"
with open("trail-report.txt", "w") as file:
    file.write(report)
print(report)
