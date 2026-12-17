export default [
  {
    levelId: 19,
    key: "foundations/reassignment",
    reference:
      "balance = 40\nbalance = balance + 15\nprint(balance)\nbalance = balance - 8\nprint(balance)\nbalance = balance * 2\nprint(balance)",
    alternative:
      "balance_value =40 \nbalance_value =balance_value +15 \nprint (balance_value )\nbalance_value =balance_value -8 \nprint (balance_value )\nbalance_value =balance_value *2 \nprint (balance_value )",
    mistake:
      "balance = 40\nbalance = balance + 15\nprint(balance)\nbalance = 40 - 8\nprint(balance)\nbalance = balance * 2\nprint(balance)",
    mistakeReason:
      "The withdrawal uses the current balance, not the original balance.",
    practice:
      "balance = 50\nbalance = balance + 10\nprint(balance)\nbalance = balance - 5\nprint(balance)\nbalance = balance * 2\nprint(balance)",
    teaching:
      "balance = 30\nbalance = balance + 10\nprint(balance)\nbalance = balance - 5\nprint(balance)\nbalance = balance * 2\nprint(balance)",
  },
  {
    levelId: 20,
    key: "foundations/labels",
    reference:
      'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total:", total)',
    alternative:
      'count_value =int (input ())\ntotal =count_value *6 \nprint ("Tickets:",count_value )\nprint ("Total:",total )',
    mistake:
      'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total: total")',
    mistakeReason:
      "A quoted name is literal text, so its value is never displayed.",
    practice:
      'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total:", total)',
    teaching:
      'count = int(input())\ntotal = count * 6\nprint("Tickets:", count)\nprint("Total:", total)',
  },
  {
    levelId: 21,
    key: "foundations/precedence",
    reference:
      'a = float(input())\nb = float(input())\nmean = (a + b) / 2\nprint(f"Mean: {mean:.2f}")',
    alternative:
      'a_value =float (input ())\nb =float (input ())\nmean =(a_value +b )/2 \nprint (f"Mean: {mean :.2f}")',
    mistake:
      'a = float(input())\nb = float(input())\nmean = a + b / 2\nprint(f"Mean: {mean:.2f}")',
    mistakeReason:
      "Only the second value is halved when the sum is not grouped.",
    practice:
      'a = float(input())\nb = float(input())\nmean = (a + b) / 2\nprint(f"Mean: {mean:.2f}")',
    teaching:
      'a = float(input())\nb = float(input())\nmean = (a + b) / 2\nprint(f"Mean: {mean:.2f}")',
  },
  {
    levelId: 22,
    key: "foundations/conversion",
    reference: 'price = int(input())\npay = price + 7\nprint("Pay:", pay)',
    alternative:
      'price_value =int (input ())\npay =price_value +7 \nprint ("Pay:",pay )',
    mistake: 'price = int(input())\npay = price - 7\nprint("Pay:", pay)',
    mistakeReason: "The fee increases the payment.",
    practice: 'price = int(input())\npay = price + 7\nprint("Pay:", pay)',
    teaching: 'price = int(input())\npay = price + 7\nprint("Pay:", pay)',
  },
  {
    levelId: 23,
    key: "foundations/swap",
    reference:
      "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(second)",
    alternative:
      "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(str(second))",
    mistake:
      "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = first\nprint(first)\nprint(second)",
    mistakeReason:
      "Overwriting both names with the same current value loses the original first value.",
    practice:
      "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(second)",
    teaching:
      "first = input()\nsecond = input()\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first)\nprint(second)",
  },
  {
    levelId: 24,
    key: "foundations/receipt",
    reference:
      'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal + fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
    alternative:
      'quantity_value =int (input ())\nunit_price =float (input ())\nfee_percent =float (input ())\nsubtotal =quantity_value *unit_price \nfee =subtotal *fee_percent /100 \ntotal =subtotal +fee \nprint ("Items:",quantity_value )\nprint (f"Subtotal: {subtotal :.2f}")\nprint (f"Fee: {fee :.2f}")\nprint (f"Total: {total :.2f}")',
    mistake:
      'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal - fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
    mistakeReason: "The displayed total must include the fee.",
    practice:
      'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal + fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
    teaching:
      'quantity = int(input())\nunit_price = float(input())\nfee_percent = float(input())\nsubtotal = quantity * unit_price\nfee = subtotal * fee_percent / 100\ntotal = subtotal + fee\nprint("Items:", quantity)\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Fee: {fee:.2f}")\nprint(f"Total: {total:.2f}")',
  },
];
