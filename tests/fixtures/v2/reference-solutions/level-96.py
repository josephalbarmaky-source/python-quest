def safe_average(total, count):
    if count == 0:
        return 0
    return total / count


print(safe_average(20, 4))
