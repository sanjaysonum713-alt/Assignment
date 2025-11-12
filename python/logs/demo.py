




from collections import Counter
import ijson

file_path = r"C:\Users\meluss\Desktop\demo\logs_1000.json"

def most_common_error_msg(parsed):
    x = [d["message"] for d in parsed]
    s = Counter(x)
    most_common = s.most_common()[0]
    return most_common


def count_of_logs(parsed):
    y = [d["level"] for d in parsed]
    s = Counter(y)
    return s


def most_5_occured_logs(parsed):
    x = [d["message"] for d in parsed]
    s = Counter(x)
    most_common = s.most_common(5)
    return most_common


def erros_per_service(parsed):
    error_count = {}
    for log in parsed:
        if log["level"] == "ERROR":
            service = log["service"]
            error_count[service] = error_count.get(service, 0) + 1
    return error_count


parsed_logs = []
with open(file_path, "r") as f:
    for log in ijson.items(f, "item"):  
        parsed_logs.append(log)


ser = most_common_error_msg(parsed_logs)
ser1 = count_of_logs(parsed_logs)
ser3 = erros_per_service(parsed_logs)
ser4 = most_5_occured_logs(parsed_logs)


print("Count of errors per service:", ser3)
print("Most common error messages:", ser)
print("Count of each log level:", ser1)
print("Most 5 occurred logs with their count:", ser4)



