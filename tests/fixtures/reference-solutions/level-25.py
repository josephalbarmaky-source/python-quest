name = input()
first_role = input()
second_role = input()

profile = {"name": name, "visits": 1}
position = (3, 4)
roles = {"guide", first_role, second_role}

profile["visits"] += 1
for key, value in profile.items():
    print(f"{key}: {value}")
x, y = position
print(f"Coordinate total: {x + y}")
print(f"Unique roles: {len(roles)}")
