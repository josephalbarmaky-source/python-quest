export default [
  {
    levelId: 111,
    key: "files/write",
    reference:
      'with open("note.txt", "w") as file:\n    file.write("Trail ready")\nprint("Saved note.txt")',
    alternative:
      'with open ("note.txt","w")as file_value :\n    file_value .write ("Trail ready")\nprint ("Saved note.txt")',
    mistake:
      'with open("note.txt", "w") as file:\n    file.write("Trail")\nprint("Saved note.txt")',
    mistakeReason: "The file must contain the complete required note.",
    practice:
      'with open("note.txt", "w") as file:\n    file.write("Route checked")\nprint("Saved note.txt")',
    teaching:
      'with open("note.txt", "w") as file:\n    file.write("Camp prepared")\nprint("Saved note.txt")',
  },
  {
    levelId: 112,
    key: "files/newlines",
    reference:
      'with open("packing.txt", "w") as file:\n    file.write("map\\nwater\\n")\nprint("Saved 2 lines")',
    alternative:
      'with open ("packing.txt","w")as file_value :\n    file_value .write ("map\\nwater\\n")\nprint ("Saved 2 lines")',
    mistake:
      'with open("packing.txt", "w") as file:\n    file.write("mapwater")\nprint("Saved 2 lines")',
    mistakeReason: "Without newline escapes the two items run together.",
    practice:
      'with open("packing.txt", "w") as file:\n    file.write("coat\\nlamp\\n")\nprint("Saved 2 lines")',
    teaching:
      'with open("packing.txt", "w") as file:\n    file.write("rope\\nfood\\n")\nprint("Saved 2 lines")',
  },
  {
    levelId: 113,
    key: "files/read",
    reference:
      'with open("note.txt", "r") as file:\n    text = file.read()\nprint(text, end="")',
    alternative:
      'with open ("note.txt","r")as file_value :\n    text =file_value .read ()\nprint (text ,end ="")',
    mistake:
      'with open("note.txt", "r") as file:\n    text = file.read()\nprint("text")',
    mistakeReason: "Print the loaded value rather than its variable name.",
    practice:
      'with open("demo.txt", "r") as file:\n    text = file.read()\nprint(text, end="")',
    teaching:
      'with open("demo.txt", "r") as file:\n    text = file.read()\nprint(text, end="")',
  },
  {
    levelId: 114,
    key: "files/file-lines",
    reference:
      'with open("items.txt", "r") as file:\n    for line in file:\n        print("Item:", line.strip())',
    alternative:
      'with open ("items.txt","r")as file_value :\n    for line in file_value :\n        print ("Item:",line .strip ())',
    mistake:
      'with open("items.txt", "r") as file:\n    for line in file:\n        print("Item:", line)',
    mistakeReason:
      "Retained newline characters create unwanted blank lines in the report.",
    practice:
      'with open("demo.txt", "r") as file:\n    for line in file:\n        print("Item:", line.strip())',
    teaching:
      'with open("demo.txt", "r") as file:\n    for line in file:\n        print("Item:", line.strip())',
  },
  {
    levelId: 115,
    key: "files/count-lines",
    reference:
      'count = 0\nwith open("items.txt", "r") as file:\n    for line in file:\n        if line.strip() != "":\n            count += 1\nprint("Items:", count)',
    alternative:
      'count_value =0 \nwith open ("items.txt","r")as file :\n    for line in file :\n        if line .strip ()!="":\n            count_value +=1 \nprint ("Items:",count_value )',
    mistake:
      'count = 0\nwith open("items.txt", "r") as file:\n    for line in file:\n        if line.strip() == "":\n            count += 1\nprint("Items:", count)',
    mistakeReason: "Count data lines, not their blank separators.",
    practice:
      'count = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        if line.strip() != "":\n            count += 1\nprint("Items:", count)',
    teaching:
      'count = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        if line.strip() != "":\n            count += 1\nprint("Items:", count)',
  },
  {
    levelId: 116,
    key: "files/append",
    reference:
      'event = input()\nwith open("log.txt", "a") as file:\n    file.write(event + "\\n")\nwith open("log.txt", "r") as file:\n    print(file.read(), end="")',
    alternative:
      'event_value =input ()\nwith open ("log.txt","a")as file :\n    file .write (event_value +"\\n")\nwith open ("log.txt","r")as file :\n    print (file .read (),end ="")',
    mistake:
      'event = input()\nwith open("log.txt", "w") as file:\n    file.write(event + "\\n")\nwith open("log.txt", "r") as file:\n    print(file.read(), end="")',
    mistakeReason: "Writing mode erases the earlier log entry.",
    practice:
      'event = input()\nwith open("log.txt", "a") as file:\n    file.write(event + "\\n")\nwith open("log.txt", "r") as file:\n    print(file.read(), end="")',
    teaching:
      'event = input()\nwith open("log.txt", "a") as file:\n    file.write(event + "\\n")\nwith open("log.txt", "r") as file:\n    print(file.read(), end="")',
  },
  {
    levelId: 117,
    key: "files/numeric-file",
    reference:
      'total = 0\nwith open("numbers.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            total += float(text)\nprint(f"Total: {total:.2f}")',
    alternative:
      'total_value =0 \nwith open ("numbers.txt","r")as file :\n    for line in file :\n        text =line .strip ()\n        if text !="":\n            total_value +=float (text )\nprint (f"Total: {total_value :.2f}")',
    mistake:
      'total = 0\nwith open("numbers.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            total = float(text)\nprint(f"Total: {total:.2f}")',
    mistakeReason: "The report must include every numeric row.",
    practice:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            total += float(text)\nprint(f"Total: {total:.2f}")',
    teaching:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            total += float(text)\nprint(f"Total: {total:.2f}")',
  },
  {
    levelId: 118,
    key: "files/write-report",
    reference:
      'total = 0\nwith open("numbers.txt", "r") as file:\n    for line in file:\n        total += int(line.strip())\nwith open("report.txt", "w") as file:\n    file.write(f"Total: {total}\\n")\nprint("Report saved")',
    alternative:
      'total_value =0 \nwith open ("numbers.txt","r")as file :\n    for line in file :\n        total_value +=int (line .strip ())\nwith open ("report.txt","w")as file :\n    file .write (f"Total: {total_value }\\n")\nprint ("Report saved")',
    mistake:
      'total = 0\nwith open("numbers.txt", "r") as file:\n    for line in file:\n        total = int(line.strip())\nwith open("report.txt", "w") as file:\n    file.write(f"Total: {total}\\n")\nprint("Report saved")',
    mistakeReason:
      "The saved report must contain the sum, not the final reading.",
    practice:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        total += int(line.strip())\nwith open("report.txt", "w") as file:\n    file.write(f"Total: {total}\\n")\nprint("Report saved")',
    teaching:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        total += int(line.strip())\nwith open("report.txt", "w") as file:\n    file.write(f"Total: {total}\\n")\nprint("Report saved")',
  },
  {
    levelId: 119,
    key: "files/clean-copy",
    reference:
      'names = []\nwith open("names.txt", "r") as file:\n    for line in file:\n        clean = line.strip().lower()\n        if clean != "":\n            names.append(clean)\nwith open("clean.txt", "w") as file:\n    for name in names:\n        file.write(name + "\\n")\nfor name in names:\n    print(name)',
    alternative:
      'names = []\nwith open("names.txt", "r") as file:\n    for line in file:\n        clean = line.strip().lower()\n        if clean != "":\n            names.append(clean)\nwith open("clean.txt", "w") as file:\n    for name in names:\n        file.write(name + "\\n")\nfor name in names:\n    print(str(name))',
    mistake:
      'names = []\nwith open("names.txt", "r") as file:\n    for line in file:\n        clean = line.strip()\n        if clean != "":\n            names.append(clean)\nwith open("clean.txt", "w") as file:\n    for name in names:\n        file.write(name + "\\n")\nfor name in names:\n    print(name)',
    mistakeReason: "Cleaning the report also requires lowercase normalisation.",
    practice:
      'names = []\nwith open("demo.txt", "r") as file:\n    for line in file:\n        clean = line.strip().lower()\n        if clean != "":\n            names.append(clean)\nwith open("clean.txt", "w") as file:\n    for name in names:\n        file.write(name + "\\n")\nfor name in names:\n    print(name)',
    teaching:
      'names = []\nwith open("demo.txt", "r") as file:\n    for line in file:\n        clean = line.strip().lower()\n        if clean != "":\n            names.append(clean)\nwith open("clean.txt", "w") as file:\n    for name in names:\n        file.write(name + "\\n")\nfor name in names:\n    print(name)',
  },
  {
    levelId: 120,
    key: "files/file-audit",
    reference:
      'accepted = 0\nrejected = 0\ntotal = 0\nwith open("readings.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            try:\n                total += float(text)\n                accepted += 1\n            except ValueError:\n                rejected += 1\nreport = f"Accepted: {accepted}\\nRejected: {rejected}\\nTotal: {total:.2f}\\n"\nwith open("audit.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    alternative:
      'accepted_value =0 \nrejected =0 \ntotal =0 \nwith open ("readings.txt","r")as file :\n    for line in file :\n        text =line .strip ()\n        if text !="":\n            try :\n                total +=float (text )\n                accepted_value +=1 \n            except ValueError :\n                rejected +=1 \nreport =f"Accepted: {accepted_value }\\nRejected: {rejected }\\nTotal: {total :.2f}\\n"\nwith open ("audit.txt","w")as file :\n    file .write (report )\nprint (report ,end ="")',
    mistake:
      'accepted = 0\nrejected = 0\ntotal = 0\nwith open("readings.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            try:\n                total += float(text)\n                accepted += 1\n            except ValueError:\n                accepted += 1\nreport = f"Accepted: {accepted}\\nRejected: {rejected}\\nTotal: {total:.2f}\\n"\nwith open("audit.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    mistakeReason: "Rejected rows must not increase the accepted count.",
    practice:
      'accepted = 0\nrejected = 0\ntotal = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            try:\n                total += float(text)\n                accepted += 1\n            except ValueError:\n                rejected += 1\nreport = f"Accepted: {accepted}\\nRejected: {rejected}\\nTotal: {total:.2f}\\n"\nwith open("audit.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    teaching:
      'accepted = 0\nrejected = 0\ntotal = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            try:\n                total += float(text)\n                accepted += 1\n            except ValueError:\n                rejected += 1\nreport = f"Accepted: {accepted}\\nRejected: {rejected}\\nTotal: {total:.2f}\\n"\nwith open("audit.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
  },
];
