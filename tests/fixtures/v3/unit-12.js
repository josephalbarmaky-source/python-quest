export default [
  {
    levelId: 87,
    key: "records/record",
    reference:
      'record = {"name": "Ari", "role": "guide", "points": 12}\nprint(record["name"])\nprint(record["role"])\nprint(record["points"])',
    alternative:
      'record_value ={"name":"Ari","role":"guide","points":12 }\nprint (record_value ["name"])\nprint (record_value ["role"])\nprint (record_value ["points"])',
    mistake:
      'record = {"name": "Ari", "role": "guide", "points": 12}\nprint(record["name"])\nprint(record["name"])\nprint(record["points"])',
    mistakeReason: "Each output line must read its matching field.",
    practice:
      'record = {"name": "Sol", "role": "scout", "points": 8}\nprint(record["name"])\nprint(record["role"])\nprint(record["points"])',
    teaching:
      'record = {"name": "Mina", "role": "scout", "points": 8}\nprint(record["name"])\nprint(record["role"])\nprint(record["points"])',
  },
  {
    levelId: 88,
    key: "records/update-field",
    reference:
      'record = {"name": "Mina", "points": 7}\nearned = int(input())\nrecord["points"] = record["points"] + earned\nprint(f"{record["name"]}: {record["points"]}")',
    alternative:
      'record_value ={"name":"Mina","points":7 }\nearned =int (input ())\nrecord_value ["points"]=record_value ["points"]+earned \nprint (f"{record_value ["name"]}: {record_value ["points"]}")',
    mistake:
      'record = {"name": "Mina", "points": 7}\nearned = int(input())\nrecord["points"] = record["points"] - earned\nprint(f"{record["name"]}: {record["points"]}")',
    mistakeReason: "Earned points increase the stored total.",
    practice:
      'record = {"name": "Mina", "points": 7}\nearned = int(input())\nrecord["points"] = record["points"] + earned\nprint(f"{record["name"]}: {record["points"]}")',
    teaching:
      'record = {"name": "Mina", "points": 7}\nearned = int(input())\nrecord["points"] = record["points"] + earned\nprint(f"{record["name"]}: {record["points"]}")',
  },
  {
    levelId: 89,
    key: "records/new-key",
    reference:
      'record = {"name": "Ari"}\nrecord["role"] = input()\nprint(record["role"])\nprint("Fields:", len(record))',
    alternative:
      'record_value ={"name":"Ari"}\nrecord_value ["role"]=input ()\nprint (record_value ["role"])\nprint ("Fields:",len (record_value ))',
    mistake:
      'record = {"name": "Ari"}\nrecord["name"] = input()\nprint(record["role"])\nprint("Fields:", len(record))',
    mistakeReason:
      "The new role must have its own key instead of overwriting the name.",
    practice:
      'record = {"name": "Ari"}\nrecord["role"] = input()\nprint(record["role"])\nprint("Fields:", len(record))',
    teaching:
      'record = {"name": "Ari"}\nrecord["role"] = input()\nprint(record["role"])\nprint("Fields:", len(record))',
  },
  {
    levelId: 90,
    key: "records/key-membership",
    reference:
      'prices = {"map": 5, "rope": 8}\nitem = input()\nif item in prices:\n    print(prices[item])\nelse:\n    print("Unknown item")',
    alternative:
      'prices_value ={"map":5 ,"rope":8 }\nitem =input ()\nif item in prices_value :\n    print (prices_value [item ])\nelse :\n    print ("Unknown item")',
    mistake:
      'prices = {"map": 5, "rope": 8}\nitem = input()\nif item not in prices:\n    print(prices[item])\nelse:\n    print("Unknown item")',
    mistakeReason: "Reversing membership attempts to look up missing keys.",
    practice:
      'prices = {"map": 5, "rope": 8}\nitem = input()\nif item in prices:\n    print(prices[item])\nelse:\n    print("Unknown item")',
    teaching:
      'prices = {"map": 5, "rope": 8}\nitem = input()\nif item in prices:\n    print(prices[item])\nelse:\n    print("Unknown item")',
  },
  {
    levelId: 91,
    key: "records/keys",
    reference:
      'stock = {"map": 3, "rope": 5, "water": 2}\nfor item in stock:\n    print(f"{item}: {stock[item]}")',
    alternative:
      'stock_value ={"map":3 ,"rope":5 ,"water":2 }\nfor item in stock_value :\n    print (f"{item }: {stock_value [item ]}")',
    mistake:
      'stock = {"map": 3, "rope": 5, "water": 2}\nfor item in stock:\n    print(f"{item}: {item}")',
    mistakeReason:
      "The value after the colon comes from the dictionary lookup.",
    practice:
      'stock = {"tent": 2, "coat": 4}\nfor item in stock:\n    print(f"{item}: {stock[item]}")',
    teaching:
      'stock = {"tent": 1, "coat": 4}\nfor item in stock:\n    print(f"{item}: {stock[item]}")',
  },
  {
    levelId: 92,
    key: "records/items",
    reference:
      'stock = {"map": 3, "rope": 5, "water": 2}\ntotal = 0\nfor item, quantity in stock.items():\n    total += quantity\nprint("Total:", total)',
    alternative:
      'stock_value ={"map":3 ,"rope":5 ,"water":2 }\ntotal =0 \nfor item ,quantity in stock_value .items ():\n    total +=quantity \nprint ("Total:",total )',
    mistake:
      'stock = {"map": 3, "rope": 5, "water": 2}\ntotal = 0\nfor item, quantity in stock.items():\n    total += 1\nprint("Total:", total)',
    mistakeReason: "Count quantities, not distinct keys.",
    practice:
      'stock = {"coat": 3, "tent": 2}\ntotal = 0\nfor item, quantity in stock.items():\n    total += quantity\nprint("Total:", total)',
    teaching:
      'stock = {"coat": 4, "tent": 2}\ntotal = 0\nfor item, quantity in stock.items():\n    total += quantity\nprint("Total:", total)',
  },
  {
    levelId: 93,
    key: "records/word-counts",
    reference:
      'words = input().split(" ")\ncounts = {}\nfor word in words:\n    if word in counts:\n        counts[word] = counts[word] + 1\n    else:\n        counts[word] = 1\nfor word, count in counts.items():\n    print(f"{word}: {count}")',
    alternative:
      'words_value =input ().split (" ")\ncounts ={}\nfor word in words_value :\n    if word in counts :\n        counts [word ]=counts [word ]+1 \n    else :\n        counts [word ]=1 \nfor word ,count in counts .items ():\n    print (f"{word }: {count }")',
    mistake:
      'words = input().split(" ")\ncounts = {}\nfor word in words:\n    if word in counts:\n        counts[word] = counts[word] + 0\n    else:\n        counts[word] = 1\nfor word, count in counts.items():\n    print(f"{word}: {count}")',
    mistakeReason: "A repeated word must increase its frequency.",
    practice:
      'words = input().split(" ")\ncounts = {}\nfor word in words:\n    if word in counts:\n        counts[word] = counts[word] + 1\n    else:\n        counts[word] = 1\nfor word, count in counts.items():\n    print(f"{word}: {count}")',
    teaching:
      'words = input().split(" ")\ncounts = {}\nfor word in words:\n    if word in counts:\n        counts[word] = counts[word] + 1\n    else:\n        counts[word] = 1\nfor word, count in counts.items():\n    print(f"{word}: {count}")',
  },
  {
    levelId: 94,
    key: "records/record-list",
    reference:
      'records = [{"name": "Ari", "score": 7}, {"name": "Mina", "score": 9}]\nfor record in records:\n    print(f"{record["name"]}: {record["score"]}")',
    alternative:
      'records_value =[{"name":"Ari","score":7 },{"name":"Mina","score":9 }]\nfor record in records_value :\n    print (f"{record ["name"]}: {record ["score"]}")',
    mistake:
      'records = [{"name": "Ari", "score": 7}, {"name": "Mina", "score": 9}]\nfor record in records:\n    print(f"{record["name"]}: {record["name"]}")',
    mistakeReason: "The score field must supply the numeric part.",
    practice:
      'records = [{"name": "Jo", "score": 5}, {"name": "Bea", "score": 8}]\nfor record in records:\n    print(f"{record["name"]}: {record["score"]}")',
    teaching:
      'records = [{"name": "Sol", "score": 5}, {"name": "Bea", "score": 8}]\nfor record in records:\n    print(f"{record["name"]}: {record["score"]}")',
  },
  {
    levelId: 95,
    key: "records/record-filter",
    reference:
      'records = [{"name": "Ari", "score": 5}, {"name": "Mina", "score": 8}, {"name": "Sol", "score": 10}]\nminimum = int(input())\ncount = 0\nfor record in records:\n    if record["score"] >= minimum:\n        print(record["name"])\n        count += 1\nprint("Matches:", count)',
    alternative:
      'records_value =[{"name":"Ari","score":5 },{"name":"Mina","score":8 },{"name":"Sol","score":10 }]\nminimum =int (input ())\ncount =0 \nfor record in records_value :\n    if record ["score"]>=minimum :\n        print (record ["name"])\n        count +=1 \nprint ("Matches:",count )',
    mistake:
      'records = [{"name": "Ari", "score": 5}, {"name": "Mina", "score": 8}, {"name": "Sol", "score": 10}]\nminimum = int(input())\ncount = 0\nfor record in records:\n    if record["score"] > minimum:\n        print(record["name"])\n        count += 1\nprint("Matches:", count)',
    mistakeReason: "The filter includes scores equal to the minimum.",
    practice:
      'records = [{"name": "Ari", "score": 5}, {"name": "Mina", "score": 8}, {"name": "Sol", "score": 10}]\nminimum = int(input())\ncount = 0\nfor record in records:\n    if record["score"] >= minimum:\n        print(record["name"])\n        count += 1\nprint("Matches:", count)',
    teaching:
      'records = [{"name": "Ari", "score": 5}, {"name": "Mina", "score": 8}, {"name": "Sol", "score": 10}]\nminimum = int(input())\ncount = 0\nfor record in records:\n    if record["score"] >= minimum:\n        print(record["name"])\n        count += 1\nprint("Matches:", count)',
  },
  {
    levelId: 96,
    key: "records/inventory",
    reference:
      'def inventory_value(records):\n    total = 0\n    for record in records:\n        total += record["quantity"] * record["price"]\n    return total\nrecords = [{"item": "map", "quantity": 3, "price": 5}, {"item": "rope", "quantity": 2, "price": 8}]\nprint(f"Value: {inventory_value(records):.2f}")',
    alternative:
      'def inventory_value (records_value ):\n    total =0 \n    for record in records_value :\n        total +=record ["quantity"]*record ["price"]\n    return total \nrecords_value =[{"item":"map","quantity":3 ,"price":5 },{"item":"rope","quantity":2 ,"price":8 }]\nprint (f"Value: {inventory_value (records_value ):.2f}")',
    mistake:
      'def inventory_value(records):\n    total = 0\n    for record in records:\n        total += record["quantity"] + record["price"]\n    return total\nrecords = [{"item": "map", "quantity": 3, "price": 5}, {"item": "rope", "quantity": 2, "price": 8}]\nprint(f"Value: {inventory_value(records):.2f}")',
    mistakeReason: "A line value multiplies quantity and unit price.",
    practice:
      'def inventory_value(records):\n    total = 0\n    for record in records:\n        total += record["quantity"] * record["price"]\n    return total\nrecords = [{"item": "map", "quantity": 1, "price": 5}, {"item": "rope", "quantity": 2, "price": 6}]\nprint(f"Value: {inventory_value(records):.2f}")',
    teaching:
      'def inventory_value(records):\n    total = 0\n    for record in records:\n        total += record["quantity"] * record["price"]\n    return total\nrecords = [{"item": "map", "quantity": 4, "price": 5}, {"item": "rope", "quantity": 2, "price": 6}]\nprint(f"Value: {inventory_value(records):.2f}")',
  },
];
