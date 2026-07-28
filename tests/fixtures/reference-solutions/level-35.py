def store_score(text, filename="score.txt"):
    try:
        score = int(text)
    except ValueError:
        return "invalid"

    if score < 0:
        return "invalid"

    with open(filename, "w") as file:
        file.write(f"{score}")

    with open(filename) as file:
        return f"saved: {file.read()}"

print(store_score("12"))
