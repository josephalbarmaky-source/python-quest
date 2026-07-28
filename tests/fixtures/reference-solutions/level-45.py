class QuestPack:
    def __init__(self):
        self.inventory = {}

    def add(self, item, quantity):
        if item in self.inventory:
            self.inventory[item] += quantity
        else:
            self.inventory[item] = quantity

    def total(self):
        total = 0
        for item in self.inventory:
            total += self.inventory[item]
        return total

pack = QuestPack()
pack.add("water", 2)
pack.add("rope", 1)
pack.add("water", 3)
print(pack.inventory["water"])
print(pack.total())
