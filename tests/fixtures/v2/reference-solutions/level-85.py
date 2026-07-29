def parse_quantity(text):
    try:
        value = int(text)
    except ValueError:
        return "invalid"
    if value <= 0:
        return "invalid"
    return value

print(parse_quantity("3"))
