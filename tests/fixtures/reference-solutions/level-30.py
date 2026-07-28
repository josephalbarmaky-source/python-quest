def analyze(steps, target=5):
    total = 0
    reached = 0

    for step in steps:
        total += step
        if step >= target:
            reached += 1

    return (total, reached)

result = analyze([3, 7, 5])
print(result[0])
print(result[1])
