class Explorer:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        return f"I am {self.name}"

explorer = Explorer("Mira")
print(explorer.introduce())
