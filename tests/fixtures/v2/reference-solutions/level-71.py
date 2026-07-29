import random
items = ["rope", "map", "lamp"]
random.seed(1)
print(items[random.randint(0, len(items) - 1)])
