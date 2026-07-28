import math

def tiles_needed(area, per_box):
    return math.ceil(area / per_box)

print(tiles_needed(10, 4))
