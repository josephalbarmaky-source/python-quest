from statistics import mean
import math
import random
def forecast(values, items):
    random.seed(1)
    return math.ceil(mean(values)), items[random.randint(0, len(items) - 1)]

print(forecast([2, 3, 4], ["rope", "map", "lamp"]))
