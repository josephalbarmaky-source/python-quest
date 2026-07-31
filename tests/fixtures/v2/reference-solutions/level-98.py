def format_report(summary):
    return f"Count: {summary['count']}\nTotal: {summary['total']}\nAverage: {summary['average']}"


summary = {"count": 3, "total": 18, "average": 6}
print(format_report(summary))
