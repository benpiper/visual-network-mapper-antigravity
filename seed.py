import random
from faker import Faker
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

# Create tables
models.Base.metadata.create_all(bind=engine)

fake = Faker()


def create_devices(db: Session, n: int = 20):
    print(f"Creating {n} devices...")
    roles = ["Firewall", "Core Switch", "Access Point", "Router", "Server"]
    statuses = ["Active", "Offline", "Maintenance"]

    devices = []
    for _ in range(n):
        device = models.Device(
            hostname=fake.hostname(),
            ip_address=fake.ipv4(),
            role=random.choice(roles),
            status=random.choice(statuses),
        )
        db.add(device)
        devices.append(device)

    db.commit()
    for d in devices:
        db.refresh(d)
    return devices


def create_connections(db: Session, devices: list, n: int = 30):
    print(f"Creating connections...")
    bandwidths = ["1Gbps", "10Gbps", "100Mbps", "40Gbps"]

    for _ in range(n):
        source = random.choice(devices)
        target = random.choice(devices)

        # Avoid self-loops
        while source.id == target.id:
            target = random.choice(devices)

        conn = models.Connection(
            source_id=source.id,
            target_id=target.id,
            bandwidth=random.choice(bandwidths),
        )
        db.add(conn)

    db.commit()


def main():
    db = SessionLocal()
    try:
        devices = create_devices(db)
        create_connections(db, devices)
        print("Seeding complete!")
    finally:
        db.close()


if __name__ == "__main__":
    main()
