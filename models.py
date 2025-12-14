from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class Device(Base):
    __tablename__ = "devices"

    id = Column(Integer, primary_key=True, index=True)
    hostname = Column(String, unique=True, index=True)
    ip_address = Column(String, unique=True, index=True)
    role = Column(String)  # Firewall, Core Switch, Access Point
    status = Column(String)  # Active, Offline, Maintenance

    # Relationships can be added here if needed for back-populating


class Connection(Base):
    __tablename__ = "connections"

    id = Column(Integer, primary_key=True, index=True)
    source_id = Column(Integer, ForeignKey("devices.id"))
    target_id = Column(Integer, ForeignKey("devices.id"))
    bandwidth = Column(String)

    source = relationship("Device", foreign_keys=[source_id])
    target = relationship("Device", foreign_keys=[target_id])
