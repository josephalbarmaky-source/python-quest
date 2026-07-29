class Pack:
    def __init__(self):
        self.count = 0
    def add(self):
        self.count += 1

pack = Pack()
pack.add()
print(pack.count)
