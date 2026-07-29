class Pack:
    def __init__(self):
        self.count = 0
    def add(self):
        self.count += 1

a = Pack()
b = Pack()
a.add()
print(a.count)
print(b.count)
