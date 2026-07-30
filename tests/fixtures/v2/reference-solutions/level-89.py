def parse_quantity(text):
    try:
        value = int(text)
    except ValueError:
        return "invalid"
    if value <= 0:
        return "invalid"
    return value

class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

pack = QuestPack()
pack.add("rope")
pack.add("map")
with open("report.txt", "w") as file:
    file.write(f"Items: {pack.total()}\n")
print(f"Items: {pack.total()}")
