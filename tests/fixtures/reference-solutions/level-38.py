import random

def roll(seed_value):
    random.seed(seed_value)
    return random.randint(1, 6)

print(roll(4))
