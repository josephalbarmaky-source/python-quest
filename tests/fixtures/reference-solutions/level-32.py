def to_number(text):
    try:
        return int(text)
    except ValueError:
        return -1

print(to_number("12"))
print(to_number("bad"))
