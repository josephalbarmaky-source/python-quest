def safe_average(total, count):
    if count == 0:
        return "invalid"
    return total / count

print(safe_average(10, 0))
