class Explorer:
    def __init__(self, name, role):
        self.name = name
        self.role = role

scout = Explorer("Mia", "scout")
print(f"{scout.name}: {scout.role}")
