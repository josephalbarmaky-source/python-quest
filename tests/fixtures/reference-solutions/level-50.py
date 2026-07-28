import math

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


def load_entries(pack, entries):
    # Unpack each (name, quantity_text) tuple.
    # Parse the quantity.
    # Add only positive quantities.
    # Return pack.
    for name, quantity_text in entries:
        quantity = parse_quantity(quantity_text)
        if quantity > 0:
            pack.add(name, quantity)

    return pack


def save_report(pack, filename="pack_report.txt"):
    # Write:
    # Quest Pack
    # one "name: quantity" line per inventory entry
    # Total: VALUE
    # Days: ceil(total / 3)
    total = pack.total()

    with open(filename, "w") as file:
        file.write("Quest Pack\n")
        for item, quantity in pack.inventory.items():
            file.write(f"{item}: {quantity}\n")
        file.write(f"Total: {total}\n")
        file.write(f"Days: {math.ceil(total / 3)}\n")


def main(entries, filename="pack_report.txt"):
    # Create a QuestPack.
    # Load entries.
    # Save the report.
    # Read, strip the final newline, and return the report text.
    pack = QuestPack()
    load_entries(pack, entries)
    save_report(pack, filename)

    with open(filename) as file:
        return file.read().strip()


demo_entries = [
    ("water", "2"),
    ("berries", "bad"),
    ("rope", "1"),
    ("water", "3"),
]
print(main(demo_entries))
