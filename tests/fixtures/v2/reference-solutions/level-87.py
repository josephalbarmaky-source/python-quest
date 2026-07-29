def load_entries(lines, pack):
    for line in lines:
        value = line.strip()
        if value:
            pack.add(value)

class QuestPack:
    def __init__(self):
        self.items = []
    def add(self, item):
        self.items.append(item)
    def total(self):
        return len(self.items)

pack = QuestPack()
load_entries(["rope\n", "", "map\n"], pack)
print(pack.total())
