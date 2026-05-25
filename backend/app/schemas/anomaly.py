from pydantic import BaseModel
from datetime import datetime


class AnomalyResponse(BaseModel):
    timestamp: datetime
    route_id: str
    vehicle_count: int
    anomaly_score: float
    anomaly_type: str
    description: str