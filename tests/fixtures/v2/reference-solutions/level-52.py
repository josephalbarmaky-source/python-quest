def safe_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(safe_number("map"))
