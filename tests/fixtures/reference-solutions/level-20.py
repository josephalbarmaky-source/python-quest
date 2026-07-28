supplies = ["rope", "water"]
new_item = input()

supplies.append(new_item)
print(f"First: {supplies[0]}")
print(f"Last: {supplies[-1]}")
print(f"Count: {len(supplies)}")
for item in supplies:
    print(f"- {item}")
