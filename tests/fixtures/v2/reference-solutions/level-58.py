with open("note.txt", "w") as file:
    file.write("trail")
with open("note.txt") as file:
    print(file.read())
