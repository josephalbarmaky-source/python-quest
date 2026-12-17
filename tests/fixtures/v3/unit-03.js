export default [
  {
    levelId: 11,
    key: "numeric-calculations/four-average",
    reference:
      '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 4\nprint(f"Average: {average:.2f}")',
    alternative:
      '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na_value =float (input ())\nb =float (input ())\nc =float (input ())\nd =float (input ())\naverage =(a_value +b +c +d )/4 \nprint (f"Average: {average :.2f}")',
    mistake:
      '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 3\nprint(f"Average: {average:.2f}")',
    mistakeReason: "The count is four, even when some values are zero.",
    practice:
      '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 4\nprint(f"Average: {average:.2f}")',
    teaching:
      '# Read four floats.\n# Divide their total by four.\n# Display two decimal places.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\naverage = (a + b + c + d) / 4\nprint(f"Average: {average:.2f}")',
  },
  {
    levelId: 12,
    key: "numeric-calculations/standard-deviation",
    reference:
      '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 0.5\nprint(f"Standard deviation: {spread:.2f}")',
    alternative:
      '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na_value =float (input ())\nb =float (input ())\nc =float (input ())\nd =float (input ())\ne =float (input ())\nmean =(a_value +b +c +d +e )/5 \nvariance =((a_value -mean )**2 +(b -mean )**2 +(c -mean )**2 +(d -mean )**2 +(e -mean )**2 )/5 \nspread =variance **0.5 \nprint (f"Standard deviation: {spread :.2f}")',
    mistake:
      '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 2\nprint(f"Standard deviation: {spread:.2f}")',
    mistakeReason: "The final operation is a square root, not another square.",
    practice:
      '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 0.5\nprint(f"Standard deviation: {spread:.2f}")',
    teaching:
      '# Read five floats.\n# Find the mean, variance, and square root.\n# Display the population standard deviation.\na = float(input())\nb = float(input())\nc = float(input())\nd = float(input())\ne = float(input())\nmean = (a + b + c + d + e) / 5\nvariance = ((a-mean)**2 + (b-mean)**2 + (c-mean)**2 + (d-mean)**2 + (e-mean)**2) / 5\nspread = variance ** 0.5\nprint(f"Standard deviation: {spread:.2f}")',
  },
  {
    levelId: 13,
    key: "numeric-calculations/point-distance",
    reference:
      '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2-y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
    alternative:
      '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1_value =float (input ())\ny1 =float (input ())\nx2 =float (input ())\ny2 =float (input ())\ndistance =((x2 -x1_value )**2 +(y2 -y1 )**2 )**0.5 \nprint (f"Distance: {distance :.2f}")',
    mistake:
      '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2+y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
    mistakeReason: "Distance uses coordinate differences, not their sums.",
    practice:
      '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2-y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
    teaching:
      '# Read the two coordinates of each point.\n# Square the differences, add, then square-root.\n# Display the distance.\nx1 = float(input())\ny1 = float(input())\nx2 = float(input())\ny2 = float(input())\ndistance = ((x2-x1)**2 + (y2-y1)**2)**0.5\nprint(f"Distance: {distance:.2f}")',
  },
  {
    levelId: 14,
    key: "numeric-calculations/percentage-change",
    reference:
      '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / initial * 100\nprint(f"Percentage increase: {change:.2f}%")',
    alternative:
      '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial_value =float (input ())\nfinal =float (input ())\nchange =(final -initial_value )/initial_value *100 \nprint (f"Percentage increase: {change :.2f}%")',
    mistake:
      '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / final * 100\nprint(f"Percentage increase: {change:.2f}%")',
    mistakeReason: "Percentage change is relative to the starting amount.",
    practice:
      '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / initial * 100\nprint(f"Percentage increase: {change:.2f}%")',
    teaching:
      '# Read initial and final values.\n# Divide the difference by the initial value and multiply by 100.\n# Display the percentage.\ninitial = float(input())\nfinal = float(input())\nchange = (final - initial) / initial * 100\nprint(f"Percentage increase: {change:.2f}%")',
  },
  {
    levelId: 15,
    key: "numeric-calculations/cylinder",
    reference:
      '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
    alternative:
      '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius_value =float (input ())\nheight =float (input ())\npi =3.14159 \nvolume =pi *radius_value **2 *height \nprint (f"Volume: {volume :.3f}")',
    mistake:
      '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius * 2 * height\nprint(f"Volume: {volume:.3f}")',
    mistakeReason: "A squared radius differs from twice the radius.",
    practice:
      '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
    teaching:
      '# Read radius and height.\n# Multiply pi by radius squared and height.\n# Display three decimal places.\nradius = float(input())\nheight = float(input())\npi = 3.14159\nvolume = pi * radius ** 2 * height\nprint(f"Volume: {volume:.3f}")',
  },
  {
    levelId: 16,
    key: "numeric-calculations/minutes",
    reference:
      '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
    alternative:
      '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes_value =int (input ())\nhours =minutes_value //60 \nremaining =minutes_value %60 \nprint (f"{hours } hours and {remaining } minutes")',
    mistake:
      '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes // 60\nprint(f"{hours} hours and {remaining} minutes")',
    mistakeReason:
      "The leftover minutes are the remainder, not another quotient.",
    practice:
      '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
    teaching:
      '# Read total minutes.\n# Calculate full hours and the remaining minutes.\n# Display both values.\nminutes = int(input())\nhours = minutes // 60\nremaining = minutes % 60\nprint(f"{hours} hours and {remaining} minutes")',
  },
  {
    levelId: 17,
    key: "numeric-calculations/scientific",
    reference:
      '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2e}")',
    alternative:
      '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber_value =float (input ())\nprint (f"{number_value :.2e}")',
    mistake:
      '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2f}")',
    mistakeReason: "Fixed decimal formatting can hide very small magnitudes.",
    practice:
      '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2e}")',
    teaching:
      '# Read a float.\n# Format it in scientific notation.\n# Display two coefficient decimal places.\nnumber = float(input())\nprint(f"{number:.2e}")',
  },
  {
    levelId: 18,
    key: "numeric-calculations/scientific-product",
    reference:
      '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
    alternative:
      '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na_value =float (input ())\nb =float (input ())\nproduct =a_value *b \nprint (f"{product :.6e}")',
    mistake:
      '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a + b\nprint(f"{product:.6e}")',
    mistakeReason:
      "Scientific notation changes display, not the multiplication operation.",
    practice:
      '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
    teaching:
      '# Read two floats.\n# Multiply their numeric values.\n# Display the product with six scientific decimal places.\na = float(input())\nb = float(input())\nproduct = a * b\nprint(f"{product:.6e}")',
  },
];
