export default [
  {
    levelId: 127,
    key: "classes/definition",
    reference: 'class Trail:\n    category = "walking"\nprint(Trail.category)',
    alternative:
      'class Trail:\n    category = "walking"\nprint(str(Trail.category))',
    mistake: 'class Trail:\n    category = "driving"\nprint(Trail.category)',
    mistakeReason: "The required category is walking.",
    practice: 'class Trail:\n    category = "running"\nprint(Trail.category)',
    teaching: 'class Trail:\n    category = "cycling"\nprint(Trail.category)',
  },
  {
    levelId: 128,
    key: "classes/instance",
    reference:
      'class Trail:\n    category = "walking"\nfirst = Trail()\nsecond = Trail()\nprint(first.category)\nprint(second.category)',
    alternative:
      'class Trail:\n    category = "walking"\nprimary = Trail()\nsecond = Trail()\nprint(primary.category)\nprint(second.category)',
    mistake:
      'class Trail:\n    category = "walking"\nfirst = Trail()\nsecond = Trail()\nprint(first.category)\nprint("second.category")',
    mistakeReason: "An attribute lookup must not be quoted as literal text.",
    practice:
      'class Trail:\n    category = "running"\nfirst = Trail()\nsecond = Trail()\nprint(first.category)\nprint(second.category)',
    teaching:
      'class Trail:\n    category = "cycling"\nfirst = Trail()\nsecond = Trail()\nprint(first.category)\nprint(second.category)',
  },
  {
    levelId: 129,
    key: "classes/initializer",
    reference:
      'class Explorer:\n    def __init__(self):\n        print("Explorer created")\nfirst = Explorer()\nsecond = Explorer()',
    alternative:
      'class Explorer :\n    def __init__ (self ):\n        print ("Explorer created")\nfirst_value =Explorer ()\nsecond =Explorer ()',
    mistake:
      'class Explorer:\n    def __init__(self):\n        print("Explorer created")\nfirst = Explorer()\nsecond = first',
    mistakeReason:
      "Assigning the existing object does not create another instance.",
    practice:
      'class Explorer:\n    def __init__(self):\n        print("Guide created")\nfirst = Explorer()\nsecond = Explorer()',
    teaching:
      'class Explorer:\n    def __init__(self):\n        print("Scout created")\nfirst = Explorer()\nsecond = Explorer()',
  },
  {
    levelId: 130,
    key: "classes/attribute",
    reference:
      'class Explorer:\n    def __init__(self, name):\n        self.name = name\nfirst = Explorer("Ari")\nsecond = Explorer("Mina")\nprint(first.name)\nprint(second.name)',
    alternative:
      'class Explorer :\n    def __init__ (self ,name ):\n        self .name =name \nfirst_value =Explorer ("Ari")\nsecond =Explorer ("Mina")\nprint (first_value .name )\nprint (second .name )',
    mistake:
      'class Explorer:\n    def __init__(self, name):\n        self.name = "Ari"\nfirst = Explorer("Ari")\nsecond = Explorer("Mina")\nprint(first.name)\nprint(second.name)',
    mistakeReason: "The attribute must use each constructor argument.",
    practice:
      'class Explorer:\n    def __init__(self, name):\n        self.name = name\nfirst = Explorer("Jo")\nsecond = Explorer("Bea")\nprint(first.name)\nprint(second.name)',
    teaching:
      'class Explorer:\n    def __init__(self, name):\n        self.name = name\nfirst = Explorer("Sol")\nsecond = Explorer("Bea")\nprint(first.name)\nprint(second.name)',
  },
  {
    levelId: 131,
    key: "classes/two-attributes",
    reference:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\nscout = Explorer("Mina", "guide")\nprint(f"{scout.name}: {scout.role}")',
    alternative:
      'class Explorer :\n    def __init__ (self ,name ,role ):\n        self .name =name \n        self .role =role \nscout_value =Explorer ("Mina","guide")\nprint (f"{scout_value .name }: {scout_value .role }")',
    mistake:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = name\nscout = Explorer("Mina", "guide")\nprint(f"{scout.name}: {scout.role}")',
    mistakeReason: "Each field stores its corresponding parameter.",
    practice:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\nscout = Explorer("Sol", "scout")\nprint(f"{scout.name}: {scout.role}")',
    teaching:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\nscout = Explorer("Bea", "scout")\nprint(f"{scout.name}: {scout.role}")',
  },
  {
    levelId: 132,
    key: "classes/method",
    reference:
      'class Explorer:\n    def signal(self):\n        return "Ready"\nscout = Explorer()\nprint(scout.signal())',
    alternative:
      'class Explorer :\n    def signal (self ):\n        return "Ready"\nscout_value =Explorer ()\nprint (scout_value .signal ())',
    mistake:
      'class Explorer:\n    def signal(self):\n        return "Waiting"\nscout = Explorer()\nprint(scout.signal())',
    mistakeReason: "The method must return the specified signal.",
    practice:
      'class Explorer:\n    def signal(self):\n        return "Equipped"\nscout = Explorer()\nprint(scout.signal())',
    teaching:
      'class Explorer:\n    def signal(self):\n        return "Prepared"\nscout = Explorer()\nprint(scout.signal())',
  },
  {
    levelId: 133,
    key: "classes/method-data",
    reference:
      'class Messenger:\n    def greet(self, name):\n        return "Hello, " + name\nmessenger = Messenger()\nprint(messenger.greet("Ari"))\nprint(messenger.greet("Mina"))',
    alternative:
      'class Messenger :\n    def greet (self ,name ):\n        return "Hello, "+name \nmessenger_value =Messenger ()\nprint (messenger_value .greet ("Ari"))\nprint (messenger_value .greet ("Mina"))',
    mistake:
      'class Messenger:\n    def greet(self, name):\n        return "Hello, Ari"\nmessenger = Messenger()\nprint(messenger.greet("Ari"))\nprint(messenger.greet("Mina"))',
    mistakeReason: "A method parameter must affect each call independently.",
    practice:
      'class Messenger:\n    def greet(self, name):\n        return "Hello, " + name\nmessenger = Messenger()\nprint(messenger.greet("Bea"))\nprint(messenger.greet("Sol"))',
    teaching:
      'class Messenger:\n    def greet(self, name):\n        return "Hello, " + name\nmessenger = Messenger()\nprint(messenger.greet("Jo"))\nprint(messenger.greet("Sol"))',
  },
  {
    levelId: 134,
    key: "classes/method-state",
    reference:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n    def label(self):\n        return f"{self.name}: {self.role}"\nscout = Explorer("Ari", "scout")\nprint(scout.label())',
    alternative:
      'class Explorer :\n    def __init__ (self ,name ,role ):\n        self .name =name \n        self .role =role \n    def label (self ):\n        return f"{self .name }: {self .role }"\nscout_value =Explorer ("Ari","scout")\nprint (scout_value .label ())',
    mistake:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n    def label(self):\n        return f"{self.role}: {self.name}"\nscout = Explorer("Ari", "scout")\nprint(scout.label())',
    mistakeReason: "The name belongs before the role in the label.",
    practice:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n    def label(self):\n        return f"{self.name}: {self.role}"\nscout = Explorer("Sol", "helper")\nprint(scout.label())',
    teaching:
      'class Explorer:\n    def __init__(self, name, role):\n        self.name = name\n        self.role = role\n    def label(self):\n        return f"{self.name}: {self.role}"\nscout = Explorer("Mina", "guide")\nprint(scout.label())',
  },
  {
    levelId: 135,
    key: "classes/state-change",
    reference:
      "class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self, amount):\n        self.count += amount\ncounter = Counter()\ncounter.add(3)\ncounter.add(5)\nprint(counter.count)",
    alternative:
      "class Counter :\n    def __init__ (self ):\n        self .count =0 \n    def add (self ,amount ):\n        self .count +=amount \ncounter_value =Counter ()\ncounter_value .add (3 )\ncounter_value .add (5 )\nprint (counter_value .count )",
    mistake:
      "class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self, amount):\n        self.count = amount\ncounter = Counter()\ncounter.add(3)\ncounter.add(5)\nprint(counter.count)",
    mistakeReason: "The second call must retain the first addition.",
    practice:
      "class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self, amount):\n        self.count += amount\ncounter = Counter()\ncounter.add(1)\ncounter.add(4)\nprint(counter.count)",
    teaching:
      "class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self, amount):\n        self.count += amount\ncounter = Counter()\ncounter.add(2)\ncounter.add(4)\nprint(counter.count)",
  },
  {
    levelId: 136,
    key: "classes/independent",
    reference:
      "class Counter:\n    def __init__(self, count):\n        self.count = count\n    def add(self, amount):\n        self.count += amount\nfirst = Counter(2)\nsecond = Counter(10)\nfirst.add(4)\nprint(first.count)\nprint(second.count)",
    alternative:
      "class Counter :\n    def __init__ (self ,count ):\n        self .count =count \n    def add (self ,amount ):\n        self .count +=amount \nfirst_value =Counter (2 )\nsecond =Counter (10 )\nfirst_value .add (4 )\nprint (first_value .count )\nprint (second .count )",
    mistake:
      "class Counter:\n    def __init__(self, count):\n        self.count = count\n    def add(self, amount):\n        self.count += amount\nfirst = Counter(2)\nsecond = first\nfirst.add(4)\nprint(first.count)\nprint(second.count)",
    mistakeReason:
      "Two variable names for one object do not create independent state.",
    practice:
      "class Counter:\n    def __init__(self, count):\n        self.count = count\n    def add(self, amount):\n        self.count += amount\nfirst = Counter(1)\nsecond = Counter(7)\nfirst.add(5)\nprint(first.count)\nprint(second.count)",
    teaching:
      "class Counter:\n    def __init__(self, count):\n        self.count = count\n    def add(self, amount):\n        self.count += amount\nfirst = Counter(3)\nsecond = Counter(7)\nfirst.add(5)\nprint(first.count)\nprint(second.count)",
  },
  {
    levelId: 137,
    key: "classes/object-list",
    reference:
      'class Pack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n    def total(self):\n        return len(self.items)\nfirst = Pack()\nsecond = Pack()\nfirst.add("map")\nfirst.add("water")\nsecond.add("coat")\nprint(first.total())\nprint(second.total())',
    alternative:
      'class Pack :\n    def __init__ (self ):\n        self .items =[]\n    def add (self ,item ):\n        self .items .append (item )\n    def total (self ):\n        return len (self .items )\nfirst_value =Pack ()\nsecond =Pack ()\nfirst_value .add ("map")\nfirst_value .add ("water")\nsecond .add ("coat")\nprint (first_value .total ())\nprint (second .total ())',
    mistake:
      'class Pack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items = [item]\n    def total(self):\n        return len(self.items)\nfirst = Pack()\nsecond = Pack()\nfirst.add("map")\nfirst.add("water")\nsecond.add("coat")\nprint(first.total())\nprint(second.total())',
    mistakeReason: "Replacing the list discards previously packed items.",
    practice:
      'class Pack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n    def total(self):\n        return len(self.items)\nfirst = Pack()\nsecond = Pack()\nfirst.add("rope")\nsecond.add("coat")\nsecond.add("food")\nprint(first.total())\nprint(second.total())',
    teaching:
      'class Pack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n    def total(self):\n        return len(self.items)\nfirst = Pack()\nsecond = Pack()\nfirst.add("map")\nsecond.add("coat")\nsecond.add("food")\nprint(first.total())\nprint(second.total())',
  },
  {
    levelId: 138,
    key: "classes/budget-object",
    reference:
      'class Budget:\n    def __init__(self, balance):\n        self.balance = balance\n    def spend(self, amount):\n        if amount >= 0 and amount <= self.balance:\n            self.balance -= amount\n            return True\n        return False\nbudget = Budget(30)\nprint(budget.spend(12))\nprint(budget.spend(25))\nprint(f"Balance: {budget.balance:.2f}")',
    alternative:
      'class Budget :\n    def __init__ (self ,balance ):\n        self .balance =balance \n    def spend (self ,amount ):\n        if amount >=0 and amount <=self .balance :\n            self .balance -=amount \n            return True \n        return False \nbudget_value =Budget (30 )\nprint (budget_value .spend (12 ))\nprint (budget_value .spend (25 ))\nprint (f"Balance: {budget_value .balance :.2f}")',
    mistake:
      'class Budget:\n    def __init__(self, balance):\n        self.balance = balance\n    def spend(self, amount):\n        if amount >= 0 and amount <= self.balance:\n            self.balance += amount\n            return True\n        return False\nbudget = Budget(30)\nprint(budget.spend(12))\nprint(budget.spend(25))\nprint(f"Balance: {budget.balance:.2f}")',
    mistakeReason: "Successful spending reduces the balance.",
    practice:
      'class Budget:\n    def __init__(self, balance):\n        self.balance = balance\n    def spend(self, amount):\n        if amount >= 0 and amount <= self.balance:\n            self.balance -= amount\n            return True\n        return False\nbudget = Budget(25)\nprint(budget.spend(7))\nprint(budget.spend(18))\nprint(f"Balance: {budget.balance:.2f}")',
    teaching:
      'class Budget:\n    def __init__(self, balance):\n        self.balance = balance\n    def spend(self, amount):\n        if amount >= 0 and amount <= self.balance:\n            self.balance -= amount\n            return True\n        return False\nbudget = Budget(20)\nprint(budget.spend(7))\nprint(budget.spend(18))\nprint(f"Balance: {budget.balance:.2f}")',
  },
];
