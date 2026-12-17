export default [
  {
    levelId: 139,
    key: "automation/two-fields",
    reference:
      'parts = input().strip().split(",")\nname = parts[0].strip()\namount = float(parts[1].strip())\nprint(f"{name}: {amount:.2f}")',
    alternative:
      'parts_value =input ().strip ().split (",")\nname =parts_value [0 ].strip ()\namount =float (parts_value [1 ].strip ())\nprint (f"{name }: {amount :.2f}")',
    mistake:
      'parts = input().strip().split(",")\nname = parts[0].strip()\namount = float(parts[0].strip())\nprint(f"{name}: {amount:.2f}")',
    mistakeReason: "Only the second field contains the amount.",
    practice:
      'parts = input().strip().split(",")\nname = parts[0].strip()\namount = float(parts[1].strip())\nprint(f"{name}: {amount:.2f}")',
    teaching:
      'parts = input().strip().split(",")\nname = parts[0].strip()\namount = float(parts[1].strip())\nprint(f"{name}: {amount:.2f}")',
  },
  {
    levelId: 140,
    key: "automation/field-count",
    reference:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    print(parts[0].strip())\n    print(parts[1].strip())',
    alternative:
      'parts_value =input ().split (",")\nif len (parts_value )!=2 :\n    print ("Invalid row")\nelse :\n    print (parts_value [0 ].strip ())\n    print (parts_value [1 ].strip ())',
    mistake:
      'parts = input().split(",")\nif len(parts) < 2:\n    print("Invalid row")\nelse:\n    print(parts[0].strip())\n    print(parts[1].strip())',
    mistakeReason: "Rows with extra fields are also invalid.",
    practice:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    print(parts[0].strip())\n    print(parts[1].strip())',
    teaching:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    print(parts[0].strip())\n    print(parts[1].strip())',
  },
  {
    levelId: 141,
    key: "automation/numeric-field",
    reference:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    try:\n        amount = float(parts[1].strip())\n        print(f"{parts[0].strip()}: {amount:.2f}")\n    except ValueError:\n        print("Invalid amount")',
    alternative:
      'parts_value =input ().split (",")\nif len (parts_value )!=2 :\n    print ("Invalid row")\nelse :\n    try :\n        amount =float (parts_value [1 ].strip ())\n        print (f"{parts_value [0 ].strip ()}: {amount :.2f}")\n    except ValueError :\n        print ("Invalid amount")',
    mistake:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    try:\n        amount = int(parts[1].strip())\n        print(f"{parts[0].strip()}: {amount:.2f}")\n    except ValueError:\n        print("Invalid amount")',
    mistakeReason: "Valid amounts may contain a decimal part.",
    practice:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    try:\n        amount = float(parts[1].strip())\n        print(f"{parts[0].strip()}: {amount:.2f}")\n    except ValueError:\n        print("Invalid amount")',
    teaching:
      'parts = input().split(",")\nif len(parts) != 2:\n    print("Invalid row")\nelse:\n    try:\n        amount = float(parts[1].strip())\n        print(f"{parts[0].strip()}: {amount:.2f}")\n    except ValueError:\n        print("Invalid amount")',
  },
  {
    levelId: 142,
    key: "automation/record-parser",
    reference:
      'def parse_row(text):\n    parts = text.split(",")\n    if len(parts) != 2:\n        return {}\n    try:\n        amount = float(parts[1].strip())\n    except ValueError:\n        return {}\n    return {"name": parts[0].strip(), "amount": amount}\nrecord = parse_row(input())\nif len(record) == 0:\n    print("Rejected")\nelse:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    alternative:
      'def parse_row (text ):\n    parts =text .split (",")\n    if len (parts )!=2 :\n        return {}\n    try :\n        amount =float (parts [1 ].strip ())\n    except ValueError :\n        return {}\n    return {"name":parts [0 ].strip (),"amount":amount }\nrecord_value =parse_row (input ())\nif len (record_value )==0 :\n    print ("Rejected")\nelse :\n    print (f"{record_value ["name"]}: {record_value ["amount"]:.2f}")',
    mistake:
      'def parse_row(text):\n    parts = text.split(",")\n    if len(parts) == 2:\n        return {}\n    try:\n        amount = float(parts[1].strip())\n    except ValueError:\n        return {}\n    return {"name": parts[0].strip(), "amount": amount}\nrecord = parse_row(input())\nif len(record) == 0:\n    print("Rejected")\nelse:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    mistakeReason:
      "The valid field count must be accepted rather than rejected.",
    practice:
      'def parse_row(text):\n    parts = text.split(",")\n    if len(parts) != 2:\n        return {}\n    try:\n        amount = float(parts[1].strip())\n    except ValueError:\n        return {}\n    return {"name": parts[0].strip(), "amount": amount}\nrecord = parse_row(input())\nif len(record) == 0:\n    print("Rejected")\nelse:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    teaching:
      'def parse_row(text):\n    parts = text.split(",")\n    if len(parts) != 2:\n        return {}\n    try:\n        amount = float(parts[1].strip())\n    except ValueError:\n        return {}\n    return {"name": parts[0].strip(), "amount": amount}\nrecord = parse_row(input())\nif len(record) == 0:\n    print("Rejected")\nelse:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
  },
  {
    levelId: 143,
    key: "automation/clean-fields",
    reference:
      'parts = input().split(",")\ncategory = parts[0].strip().lower()\namount = float(parts[1].strip())\nprint(f"{category},{amount:.2f}")',
    alternative:
      'parts_value =input ().split (",")\ncategory =parts_value [0 ].strip ().lower ()\namount =float (parts_value [1 ].strip ())\nprint (f"{category },{amount :.2f}")',
    mistake:
      'parts = input().split(",")\ncategory = parts[0].strip()\namount = float(parts[1].strip())\nprint(f"{category},{amount:.2f}")',
    mistakeReason:
      "Case normalisation keeps equivalent category names together.",
    practice:
      'parts = input().split(",")\ncategory = parts[0].strip().lower()\namount = float(parts[1].strip())\nprint(f"{category},{amount:.2f}")',
    teaching:
      'parts = input().split(",")\ncategory = parts[0].strip().lower()\namount = float(parts[1].strip())\nprint(f"{category},{amount:.2f}")',
  },
  {
    levelId: 144,
    key: "automation/batch-input",
    reference:
      'count = int(input())\nrecords = []\nfor index in range(count):\n    parts = input().split(",")\n    records.append({"name": parts[0].strip(), "amount": float(parts[1])})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")\nprint("Records:", len(records))',
    alternative:
      'count_value =int (input ())\nrecords =[]\nfor index in range (count_value ):\n    parts =input ().split (",")\n    records .append ({"name":parts [0 ].strip (),"amount":float (parts [1 ])})\nfor record in records :\n    print (f"{record ["name"]}: {record ["amount"]:.2f}")\nprint ("Records:",len (records ))',
    mistake:
      'count = int(input())\nrecords = []\nfor index in range(count - 1):\n    parts = input().split(",")\n    records.append({"name": parts[0].strip(), "amount": float(parts[1])})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")\nprint("Records:", len(records))',
    mistakeReason: "Every promised row must become a record.",
    practice:
      'count = int(input())\nrecords = []\nfor index in range(count):\n    parts = input().split(",")\n    records.append({"name": parts[0].strip(), "amount": float(parts[1])})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")\nprint("Records:", len(records))',
    teaching:
      'count = int(input())\nrecords = []\nfor index in range(count):\n    parts = input().split(",")\n    records.append({"name": parts[0].strip(), "amount": float(parts[1])})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")\nprint("Records:", len(records))',
  },
  {
    levelId: 145,
    key: "automation/accepted-rejected",
    reference:
      'count = int(input())\nrecords = []\nrejected = 0\nfor index in range(count):\n    parts = input().split(",")\n    if len(parts) != 2:\n        rejected += 1\n    else:\n        try:\n            amount = float(parts[1])\n            records.append({"name": parts[0].strip(), "amount": amount})\n        except ValueError:\n            rejected += 1\ntotal = 0\nfor record in records:\n    total += record["amount"]\nprint("Accepted:", len(records))\nprint("Rejected:", rejected)\nprint(f"Total: {total:.2f}")',
    alternative:
      'count_value =int (input ())\nrecords =[]\nrejected =0 \nfor index in range (count_value ):\n    parts =input ().split (",")\n    if len (parts )!=2 :\n        rejected +=1 \n    else :\n        try :\n            amount =float (parts [1 ])\n            records .append ({"name":parts [0 ].strip (),"amount":amount })\n        except ValueError :\n            rejected +=1 \ntotal =0 \nfor record in records :\n    total +=record ["amount"]\nprint ("Accepted:",len (records ))\nprint ("Rejected:",rejected )\nprint (f"Total: {total :.2f}")',
    mistake:
      'count = int(input())\nrecords = []\nrejected = 0\nfor index in range(count):\n    parts = input().split(",")\n    if len(parts) != 2:\n        rejected += 1\n    else:\n        try:\n            amount = float(parts[1])\n            records.append({"name": parts[0].strip(), "amount": amount})\n        except ValueError:\n            rejected += 1\ntotal = 0\nfor record in records:\n    total = record["amount"]\nprint("Accepted:", len(records))\nprint("Rejected:", rejected)\nprint(f"Total: {total:.2f}")',
    mistakeReason: "The batch total includes every accepted amount.",
    practice:
      'count = int(input())\nrecords = []\nrejected = 0\nfor index in range(count):\n    parts = input().split(",")\n    if len(parts) != 2:\n        rejected += 1\n    else:\n        try:\n            amount = float(parts[1])\n            records.append({"name": parts[0].strip(), "amount": amount})\n        except ValueError:\n            rejected += 1\ntotal = 0\nfor record in records:\n    total += record["amount"]\nprint("Accepted:", len(records))\nprint("Rejected:", rejected)\nprint(f"Total: {total:.2f}")',
    teaching:
      'count = int(input())\nrecords = []\nrejected = 0\nfor index in range(count):\n    parts = input().split(",")\n    if len(parts) != 2:\n        rejected += 1\n    else:\n        try:\n            amount = float(parts[1])\n            records.append({"name": parts[0].strip(), "amount": amount})\n        except ValueError:\n            rejected += 1\ntotal = 0\nfor record in records:\n    total += record["amount"]\nprint("Accepted:", len(records))\nprint("Rejected:", rejected)\nprint(f"Total: {total:.2f}")',
  },
  {
    levelId: 146,
    key: "automation/group-totals",
    reference:
      'totals = {}\nfor index in range(3):\n    parts = input().split(",")\n    category = parts[0].strip().lower()\n    amount = float(parts[1])\n    if category in totals:\n        totals[category] = totals[category] + amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    alternative:
      'totals_value ={}\nfor index in range (3 ):\n    parts =input ().split (",")\n    category =parts [0 ].strip ().lower ()\n    amount =float (parts [1 ])\n    if category in totals_value :\n        totals_value [category ]=totals_value [category ]+amount \n    else :\n        totals_value [category ]=amount \nfor category ,total in totals_value .items ():\n    print (f"{category }: {total :.2f}")',
    mistake:
      'totals = {}\nfor index in range(3):\n    parts = input().split(",")\n    category = parts[0].strip().lower()\n    amount = float(parts[1])\n    if category in totals:\n        totals[category] = amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    mistakeReason:
      "Replacing a category total loses earlier rows in that group.",
    practice:
      'totals = {}\nfor index in range(3):\n    parts = input().split(",")\n    category = parts[0].strip().lower()\n    amount = float(parts[1])\n    if category in totals:\n        totals[category] = totals[category] + amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    teaching:
      'totals = {}\nfor index in range(3):\n    parts = input().split(",")\n    category = parts[0].strip().lower()\n    amount = float(parts[1])\n    if category in totals:\n        totals[category] = totals[category] + amount\n    else:\n        totals[category] = amount\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
  },
  {
    levelId: 147,
    key: "automation/find-largest",
    reference:
      'records = [{"name": "map", "amount": 5}, {"name": "rope", "amount": 12}, {"name": "water", "amount": 3}]\nbest = records[0]\nfor record in records:\n    if record["amount"] > best["amount"]:\n        best = record\nprint(f"{best["name"]}: {best["amount"]:.2f}")',
    alternative:
      'records_value =[{"name":"map","amount":5 },{"name":"rope","amount":12 },{"name":"water","amount":3 }]\nbest =records_value [0 ]\nfor record in records_value :\n    if record ["amount"]>best ["amount"]:\n        best =record \nprint (f"{best ["name"]}: {best ["amount"]:.2f}")',
    mistake:
      'records = [{"name": "map", "amount": 5}, {"name": "rope", "amount": 12}, {"name": "water", "amount": 3}]\nbest = records[0]\nfor record in records:\n    if record["amount"] < best["amount"]:\n        best = record\nprint(f"{best["name"]}: {best["amount"]:.2f}")',
    mistakeReason: "The comparison must select the greatest amount.",
    practice:
      'records = [{"name": "map", "amount": 2}, {"name": "rope", "amount": 7}, {"name": "water", "amount": 3}]\nbest = records[0]\nfor record in records:\n    if record["amount"] > best["amount"]:\n        best = record\nprint(f"{best["name"]}: {best["amount"]:.2f}")',
    teaching:
      'records = [{"name": "map", "amount": 20}, {"name": "rope", "amount": 7}, {"name": "water", "amount": 3}]\nbest = records[0]\nfor record in records:\n    if record["amount"] > best["amount"]:\n        best = record\nprint(f"{best["name"]}: {best["amount"]:.2f}")',
  },
  {
    levelId: 148,
    key: "automation/deduplicate",
    reference:
      'seen = {}\nrecords = []\nfor index in range(3):\n    parts = input().split(",")\n    name = parts[0].strip().lower()\n    amount = float(parts[1])\n    if name not in seen:\n        seen[name] = True\n        records.append({"name": name, "amount": amount})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    alternative:
      'seen_value ={}\nrecords =[]\nfor index in range (3 ):\n    parts =input ().split (",")\n    name =parts [0 ].strip ().lower ()\n    amount =float (parts [1 ])\n    if name not in seen_value :\n        seen_value [name ]=True \n        records .append ({"name":name ,"amount":amount })\nfor record in records :\n    print (f"{record ["name"]}: {record ["amount"]:.2f}")',
    mistake:
      'seen = {}\nrecords = []\nfor index in range(3):\n    parts = input().split(",")\n    name = parts[0].strip().lower()\n    amount = float(parts[1])\n    if name in seen:\n        seen[name] = True\n        records.append({"name": name, "amount": amount})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    mistakeReason: "Only a first occurrence should be retained.",
    practice:
      'seen = {}\nrecords = []\nfor index in range(3):\n    parts = input().split(",")\n    name = parts[0].strip().lower()\n    amount = float(parts[1])\n    if name not in seen:\n        seen[name] = True\n        records.append({"name": name, "amount": amount})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
    teaching:
      'seen = {}\nrecords = []\nfor index in range(3):\n    parts = input().split(",")\n    name = parts[0].strip().lower()\n    amount = float(parts[1])\n    if name not in seen:\n        seen[name] = True\n        records.append({"name": name, "amount": amount})\nfor record in records:\n    print(f"{record["name"]}: {record["amount"]:.2f}")',
  },
  {
    levelId: 149,
    key: "automation/file-import",
    reference:
      'total = 0\nwith open("sales.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            amount = float(parts[1])\n            total += amount\n            print(f"{parts[0]}: {amount:.2f}")\nprint(f"Total: {total:.2f}")',
    alternative:
      'total_value =0 \nwith open ("sales.txt","r")as file :\n    for line in file :\n        text =line .strip ()\n        if text !="":\n            parts =text .split (",")\n            amount =float (parts [1 ])\n            total_value +=amount \n            print (f"{parts [0 ]}: {amount :.2f}")\nprint (f"Total: {total_value :.2f}")',
    mistake:
      'total = 0\nwith open("sales.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            amount = float(parts[1])\n            total = amount\n            print(f"{parts[0]}: {amount:.2f}")\nprint(f"Total: {total:.2f}")',
    mistakeReason: "The final total must include all file rows.",
    practice:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            amount = float(parts[1])\n            total += amount\n            print(f"{parts[0]}: {amount:.2f}")\nprint(f"Total: {total:.2f}")',
    teaching:
      'total = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            amount = float(parts[1])\n            total += amount\n            print(f"{parts[0]}: {amount:.2f}")\nprint(f"Total: {total:.2f}")',
  },
  {
    levelId: 150,
    key: "automation/report-export",
    reference:
      'count = 0\ntotal = 0\nwith open("sales.txt", "r") as file:\n    for line in file:\n        parts = line.strip().split(",")\n        total += float(parts[1])\n        count += 1\nreport = f"Lines: {count}\\nTotal: {total:.2f}\\n"\nwith open("summary.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    alternative:
      'count_value =0 \ntotal =0 \nwith open ("sales.txt","r")as file :\n    for line in file :\n        parts =line .strip ().split (",")\n        total +=float (parts [1 ])\n        count_value +=1 \nreport =f"Lines: {count_value }\\nTotal: {total :.2f}\\n"\nwith open ("summary.txt","w")as file :\n    file .write (report )\nprint (report ,end ="")',
    mistake:
      'count = 0\ntotal = 0\nwith open("sales.txt", "r") as file:\n    for line in file:\n        parts = line.strip().split(",")\n        total += float(parts[1])\n        count += 2\nreport = f"Lines: {count}\\nTotal: {total:.2f}\\n"\nwith open("summary.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    mistakeReason: "The line counter increases once per processed row.",
    practice:
      'count = 0\ntotal = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        parts = line.strip().split(",")\n        total += float(parts[1])\n        count += 1\nreport = f"Lines: {count}\\nTotal: {total:.2f}\\n"\nwith open("summary.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
    teaching:
      'count = 0\ntotal = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        parts = line.strip().split(",")\n        total += float(parts[1])\n        count += 1\nreport = f"Lines: {count}\\nTotal: {total:.2f}\\n"\nwith open("summary.txt", "w") as file:\n    file.write(report)\nprint(report, end="")',
  },
  {
    levelId: 151,
    key: "automation/repeatable-run",
    reference:
      'def write_total(values):\n    total = 0\n    for value in values:\n        total += value\n    with open("total.txt", "w") as file:\n        file.write(f"Total: {total:.2f}\\n")\nwrite_total([2, 3])\nwrite_total([4, 6])\nwith open("total.txt", "r") as file:\n    print(file.read(), end="")',
    alternative:
      'def write_total (values ):\n    total_value =0 \n    for value in values :\n        total_value +=value \n    with open ("total.txt","w")as file :\n        file .write (f"Total: {total_value :.2f}\\n")\nwrite_total ([2 ,3 ])\nwrite_total ([4 ,6 ])\nwith open ("total.txt","r")as file :\n    print (file .read (),end ="")',
    mistake:
      'def write_total(values):\n    total = 0\n    for value in values:\n        total += value\n    with open("total.txt", "a") as file:\n        file.write(f"Total: {total:.2f}\\n")\nwrite_total([2, 3])\nwrite_total([4, 6])\nwith open("total.txt", "r") as file:\n    print(file.read(), end="")',
    mistakeReason: "Appending duplicates report content across repeat runs.",
    practice:
      'def write_total(values):\n    total = 0\n    for value in values:\n        total += value\n    with open("total.txt", "w") as file:\n        file.write(f"Total: {total:.2f}\\n")\nwrite_total([1, 2])\nwrite_total([7, 9])\nwith open("total.txt", "r") as file:\n    print(file.read(), end="")',
    teaching:
      'def write_total(values):\n    total = 0\n    for value in values:\n        total += value\n    with open("total.txt", "w") as file:\n        file.write(f"Total: {total:.2f}\\n")\nwrite_total([1, 2])\nwrite_total([5, 8])\nwith open("total.txt", "r") as file:\n    print(file.read(), end="")',
  },
  {
    levelId: 152,
    key: "automation/automation-audit",
    reference:
      'totals = {}\nrejected = 0\nwith open("expenses.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            if len(parts) != 2:\n                rejected += 1\n            else:\n                try:\n                    category = parts[0].strip().lower()\n                    amount = float(parts[1])\n                    if category in totals:\n                        totals[category] = totals[category] + amount\n                    else:\n                        totals[category] = amount\n                except ValueError:\n                    rejected += 1\nprint("Rejected:", rejected)\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    alternative:
      'totals_value ={}\nrejected =0 \nwith open ("expenses.txt","r")as file :\n    for line in file :\n        text =line .strip ()\n        if text !="":\n            parts =text .split (",")\n            if len (parts )!=2 :\n                rejected +=1 \n            else :\n                try :\n                    category =parts [0 ].strip ().lower ()\n                    amount =float (parts [1 ])\n                    if category in totals_value :\n                        totals_value [category ]=totals_value [category ]+amount \n                    else :\n                        totals_value [category ]=amount \n                except ValueError :\n                    rejected +=1 \nprint ("Rejected:",rejected )\nfor category ,total in totals_value .items ():\n    print (f"{category }: {total :.2f}")',
    mistake:
      'totals = {}\nrejected = 0\nwith open("expenses.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            if len(parts) != 2:\n                rejected += 1\n            else:\n                try:\n                    category = parts[0].strip().lower()\n                    amount = float(parts[1])\n                    if category in totals:\n                        totals[category] = amount\n                    else:\n                        totals[category] = amount\n                except ValueError:\n                    rejected += 1\nprint("Rejected:", rejected)\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    mistakeReason:
      "Repeated categories must accumulate instead of replacing their total.",
    practice:
      'totals = {}\nrejected = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            if len(parts) != 2:\n                rejected += 1\n            else:\n                try:\n                    category = parts[0].strip().lower()\n                    amount = float(parts[1])\n                    if category in totals:\n                        totals[category] = totals[category] + amount\n                    else:\n                        totals[category] = amount\n                except ValueError:\n                    rejected += 1\nprint("Rejected:", rejected)\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
    teaching:
      'totals = {}\nrejected = 0\nwith open("demo.txt", "r") as file:\n    for line in file:\n        text = line.strip()\n        if text != "":\n            parts = text.split(",")\n            if len(parts) != 2:\n                rejected += 1\n            else:\n                try:\n                    category = parts[0].strip().lower()\n                    amount = float(parts[1])\n                    if category in totals:\n                        totals[category] = totals[category] + amount\n                    else:\n                        totals[category] = amount\n                except ValueError:\n                    rejected += 1\nprint("Rejected:", rejected)\nfor category, total in totals.items():\n    print(f"{category}: {total:.2f}")',
  },
];
