def parse_quantity(text):
    try:
        quantity = int(text)
    except ValueError:
        return 0

    if quantity < 1:
        return 0

    return quantity


class QuestPack:
    def __init__(self):
        # Create an empty inventory dictionary.
        self.inventory = {}

    def add(self, item, quantity):
        # Add or accumulate quantity.
        if item in self.inventory:
            self.inventory[item] += quantity
        else:
            self.inventory[item] = quantity

    def total(self):
        # Sum and return all quantities.
        total = 0
        for item in self.inventory:
            total += self.inventory[item]
        return total
