from pydantic import BaseModel
from typing import Optional, List


# Device Schemas
class DeviceBase(BaseModel):
    hostname: str
    ip_address: str
    role: str
    status: str


class DeviceCreate(DeviceBase):
    pass


class Device(DeviceBase):
    id: int

    class Config:
        orm_mode = True


# Connection Schemas
class ConnectionBase(BaseModel):
    source_id: int
    target_id: int
    bandwidth: str


class ConnectionCreate(ConnectionBase):
    pass


class Connection(ConnectionBase):
    id: int
    source: Optional[Device] = None
    target: Optional[Device] = None

    class Config:
        orm_mode = True
