from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class TrafficRecordResponse(BaseModel):
    id: int
    timestamp: datetime
    location_id: str
    route_id: str
    vehicle_count: int
    avg_speed: Optional[float]
    congestion_level: Optional[float]
    weather: Optional[str]
    temperature: Optional[float]
    rainfall: Optional[float]
    latitude: Optional[float]
    longitude: Optional[float]

    class Config:
        from_attributes = True