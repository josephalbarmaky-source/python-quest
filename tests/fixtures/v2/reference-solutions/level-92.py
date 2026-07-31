def safe_score(field):
    try:
        return int(field)
    except ValueError:
        return 0


print(safe_score("7"))
