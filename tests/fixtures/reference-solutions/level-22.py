hero = {"name": "Mira", "coins": 4}
bonus = int(input())

hero["coins"] += bonus
for key in hero:
    print(f"{key}={hero[key]}")
