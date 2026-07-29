from statistics import mean
import math
def planned(items):
    return math.ceil(mean(items))

print(planned([2, 3, 4]))
