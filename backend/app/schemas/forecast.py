from pydantic import BaseModel
from typing import List, Optional


class ForecastRequest(BaseModel):
    route_id: str
    horizon: str = "24h"  
    model_type: str = "regression"


class ForecastPoint(BaseModel):
    timestamp: str
    predicted_vehicle_count: float
    predicted_congestion: float


class ForecastResponse(BaseModel):
    route_id: str
    horizon: str
    model_type: str
    forecast: List[ForecastPoint]