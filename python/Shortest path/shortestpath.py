import csv
from collections import deque



def load_network_from_csv(file_path):
  
    network = {}
    with open(file_path, newline='', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            user, friend = row["user"], row["friend"]
            if user not in network:
                network[user] = []
            network[user].append(friend)
    return network




def find_path_bfs(network, start, target):
   
    if start not in network or target not in network:
        print("One or both users not found in network.")
        return None

    if start == target:
        return [start]

    visited = set([start])
    queue = deque([[start]])  

    while queue:
        path = queue.popleft()
        user = path[-1]

        for friend in network.get(user, []):
            if friend in visited:
                continue

            new_path = path + [friend]
            if friend == target:
                return new_path  

            queue.append(new_path)
            visited.add(friend)

    return None  

if __name__ == "__main__":
    file_path = "social_network_rich.csv"
    print("⏳ Loading network from CSV...")
    network = load_network_from_csv(file_path)
    print(f" Network loaded successfully with {len(network)} users.")

    start_user = "User00001"
    target_user = "User00500"

    print(f"\n🔍 Finding path between {start_user} and {target_user}...")
    path = find_path_bfs(network, start_user, target_user)

    if path:
        print(f"\n Shortest path found ({len(path)-1} connections):")
        print(" → ".join(path))
    else:
        print(f" No connection found between {start_user} and {target_user}.")
