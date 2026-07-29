def positive(text):
    value = int(text)
    if value <= 0:
        return "invalid"
    return value

print(positive("0"))
