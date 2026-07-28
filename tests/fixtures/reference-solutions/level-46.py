def parse_quantity(text):
    try:
        quantity = int(text)
    except ValueError:
        return 0

    if quantity < 1:
        return 0

    return quantity
