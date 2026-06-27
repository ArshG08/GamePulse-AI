import pandas as pd

players = pd.read_csv("data/players.csv")
devices = pd.read_csv("data/devices.csv")
social = pd.read_csv("data/social.csv")
sessions = pd.read_csv("data/sessions.csv")
matches = pd.read_csv("data/matches.csv")
patches = pd.read_csv("data/patches.csv")

print("\n=== DATA QUALITY REPORT ===\n")

print("Players:", len(players))
print("Devices:", len(devices))
print("Social:", len(social))
print("Sessions:", len(sessions))
print("Matches:", len(matches))
print("Patches:", len(patches))

print("\nDuplicate Players:")
print(players["player_id"].duplicated().sum())

print("\nNegative FPS:")
print((devices["fps"] < 0).sum())

print("\nNegative Ping:")
print((devices["ping"] < 0).sum())

print("\nNegative Kills:")
print((matches["kills"] < 0).sum())

print("\nNegative Deaths:")
print((matches["deaths"] < 0).sum())

print("\nNegative Assists:")
print((matches["assists"] < 0).sum())

print("\nDone.")