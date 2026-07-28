import math
import random
from statistics import mean

def forecast(values, seed):
    random.seed(seed)
    rounded_average = math.ceil(mean(values))
    index = random.randint(0, len(values) - 1)
    chosen_value = values[index]
    return (rounded_average, chosen_value)

result = forecast([2, 5, 9], 4)
print(result[0])
print(result[1])
