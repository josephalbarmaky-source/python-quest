with open("note.txt", "w") as file:
    file.write("rope\nmap\n")

with open("note.txt") as file:
    for line in file:
        print(line)
