class Counter:
    def __init__(self):
        self.count = 0

    def add(self, amount):
        self.count += amount

    def total(self):
        return self.count

counter = Counter()
counter.add(2)
counter.add(3)
print(counter.total())
