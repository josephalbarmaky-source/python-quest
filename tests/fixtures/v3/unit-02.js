export default [
  {
    levelId: 6,
    key: "expressions/identifiers",
    reference:
      '_salesman1 = 12\nfOrM_1040 = 40\nprint(_salesman1 + fOrM_1040)\nprint("room&Board")\nprint("1040B")\nprint("@variable")\nprint("INCOME 2008")',
    alternative:
      '_salesman1 = 12\nfOrM_1040 = 40\nprint(fOrM_1040 + _salesman1)\nprint("room&Board")\nprint("1040B")\nprint("@variable")\nprint("INCOME 2008")',
    mistake:
      '_salesman1 = 12\nfOrM_1040 = 40\nprint(_salesman1 + fOrM_1040)\nprint("room&Board")\nprint("fOrM_1040")\nprint("@variable")\nprint("INCOME 2008")',
    mistakeReason:
      "A mixed-case name beginning with a letter is valid; a leading digit is not.",
    practice:
      '_guide1 = 6\nmap_2026 = 20\nprint(_guide1 + map_2026)\nprint("trail&camp")\nprint("1020B")\nprint("@place")\nprint("CAMP NAME")',
    teaching:
      '_guide1 = 8\nmap_2026 = 20\nprint(_guide1 + map_2026)\nprint("trail&camp")\nprint("1020B")\nprint("@place")\nprint("CAMP NAME")',
  },
  {
    levelId: 7,
    key: "expressions/five-grades",
    reference:
      'g1 = 85\ng2 = 90\ng3 = 78\ng4 = 92\ng5 = 88\naverage = (g1 + g2 + g3 + g4 + g5) / 5\nprint(f"Average: {average:.2f}")',
    alternative:
      'g1_value =85 \ng2 =90 \ng3 =78 \ng4 =92 \ng5 =88 \naverage =(g1_value +g2 +g3 +g4 +g5 )/5 \nprint (f"Average: {average :.2f}")',
    mistake:
      'g1 = 85\ng2 = 90\ng3 = 78\ng4 = 92\ng5 = 88\naverage = (g1 + g2 + g3 + g4 + g5) / 4\nprint(f"Average: {average:.2f}")',
    mistakeReason: "Five grades require a denominator of five.",
    practice:
      'g1 = 90\ng2 = 75\ng3 = 80\ng4 = 65\ng5 = 70\naverage = (g1 + g2 + g3 + g4 + g5) / 5\nprint(f"Average: {average:.2f}")',
    teaching:
      'g1 = 60\ng2 = 75\ng3 = 80\ng4 = 65\ng5 = 70\naverage = (g1 + g2 + g3 + g4 + g5) / 5\nprint(f"Average: {average:.2f}")',
  },
  {
    levelId: 8,
    key: "expressions/temperature",
    reference:
      'fahrenheit = float(input())\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
    alternative:
      'fahrenheit_value =float (input ())\ncelsius =(fahrenheit_value -32 )*5 /9 \nprint (f"Celsius: {celsius :.1f}")',
    mistake:
      'fahrenheit = float(input())\ncelsius = fahrenheit - 32 * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
    mistakeReason:
      "Without grouping, multiplication occurs before subtraction.",
    practice:
      'fahrenheit = float(input())\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
    teaching:
      'fahrenheit = float(input())\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(f"Celsius: {celsius:.1f}")',
  },
  {
    levelId: 9,
    key: "expressions/body-composition",
    reference:
      'weight = 70.5\nfat = 15.2\nlean = 55.3\nwater = 40.8\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_m ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
    alternative:
      'weight_value =70.5 \nfat =15.2 \nlean =55.3 \nwater =40.8 \nheight_cm =float (input ())\nheight_m =height_cm /100 \nfat_percent =fat /weight_value *100 \nmuscle_percent =lean /weight_value *100 \nbfmi =fat /height_m **2 \nwater_percent =water /weight_value *100 \nprint (f"Fat: {fat_percent :.2f}%")\nprint (f"Muscle: {muscle_percent :.2f}%")\nprint (f"BFMI: {bfmi :.2f}")\nprint (f"Water: {water_percent :.2f}%")',
    mistake:
      'weight = 70.5\nfat = 15.2\nlean = 55.3\nwater = 40.8\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_cm ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
    mistakeReason: "The BFMI denominator uses metres, not centimetres.",
    practice:
      'weight = 80.0\nfat = 16.0\nlean = 60.0\nwater = 48.0\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_m ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
    teaching:
      'weight = 80.0\nfat = 16.0\nlean = 60.0\nwater = 48.0\nheight_cm = float(input())\nheight_m = height_cm / 100\nfat_percent = fat / weight * 100\nmuscle_percent = lean / weight * 100\nbfmi = fat / height_m ** 2\nwater_percent = water / weight * 100\nprint(f"Fat: {fat_percent:.2f}%")\nprint(f"Muscle: {muscle_percent:.2f}%")\nprint(f"BFMI: {bfmi:.2f}")\nprint(f"Water: {water_percent:.2f}%")',
  },
  {
    levelId: 10,
    key: "expressions/restaurant",
    reference:
      '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal + tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
    alternative:
      '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift_value =float (input ())\ntax_rate =float (input ())\napp1 =float (input ())\nentree1 =float (input ())\ndrinks1 =float (input ())\ndessert1 =float (input ())\napp2 =float (input ())\nentree2 =float (input ())\ndrinks2 =float (input ())\ndessert2 =float (input ())\nsubtotal =app1 +entree1 +drinks1 +dessert1 +app2 +entree2 +drinks2 +dessert2 \ntax =subtotal *tax_rate /100 \ntab =subtotal +tax -gift_value \nprint (f"Subtotal: {subtotal :.2f}")\nprint (f"Tax: {tax :.2f}")\nprint (f"Tab: {tab :.2f}")',
    mistake:
      '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal - tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
    mistakeReason: "Tax is added to the bill, not subtracted.",
    practice:
      '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal + tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
    teaching:
      '# Read the gift, tax rate and eight prices.\n# Add prices, calculate tax, then subtract the gift.\n# Display three money amounts.\ngift = float(input())\ntax_rate = float(input())\napp1 = float(input())\nentree1 = float(input())\ndrinks1 = float(input())\ndessert1 = float(input())\napp2 = float(input())\nentree2 = float(input())\ndrinks2 = float(input())\ndessert2 = float(input())\nsubtotal = app1 + entree1 + drinks1 + dessert1 + app2 + entree2 + drinks2 + dessert2\ntax = subtotal * tax_rate / 100\ntab = subtotal + tax - gift\nprint(f"Subtotal: {subtotal:.2f}")\nprint(f"Tax: {tax:.2f}")\nprint(f"Tab: {tab:.2f}")',
  },
];
