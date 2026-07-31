def safe_score(field):
    try:
        return int(field)
    except ValueError:
        return 0


fields = ["7", "bad", "4"]
total = 0
for field in fields:
    value = safe_score(field)
    if value > 0:
        total += value
print(total)
