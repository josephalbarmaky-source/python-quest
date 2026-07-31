records = [" Pine , 7 ", " River , 4 "]
names = []
scores = []
for record in records:
    fields = record.split(",")
    names.append(fields[0].strip())
    scores.append(int(fields[1].strip()))
print(names)
print(scores)
