number = int(input())

try:
    print(10 / number)
except ZeroDivisionError:
    print("Cannot divide")
