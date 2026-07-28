start = int(input())
count = start
total = 0

while count > 0:
    print(count)
    count -= 1

for number in range(1, start + 1):
    total += number

print(f"Total: {total}")
