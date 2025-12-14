import requests
import sys
import time

BASE_URL = "http://127.0.0.1:8000"


def wait_for_api():
    for _ in range(10):
        try:
            requests.get(f"{BASE_URL}/docs")
            return True
        except requests.exceptions.ConnectionError:
            time.sleep(1)
    return False


def test_endpoints():
    if not wait_for_api():
        print("API did not start in time.")
        sys.exit(1)

    print("Checking devices...")
    r = requests.get(f"{BASE_URL}/devices/")
    if r.status_code != 200:
        print(f"Failed to get devices: {r.status_code}")
        sys.exit(1)

    devices = r.json()
    print(f"Found {len(devices)} devices.")
    if len(devices) < 20:
        print("Warning: Expected 20 devices.")

    print("Checking connections...")
    r = requests.get(f"{BASE_URL}/connections/")
    if r.status_code != 200:
        print(f"Failed to get connections: {r.status_code}")
        sys.exit(1)

    connections = r.json()
    print(f"Found {len(connections)} connections.")

    print("Verification SUCCESS")


if __name__ == "__main__":
    test_endpoints()
