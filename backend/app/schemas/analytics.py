from pydantic import BaseModel
from typing import List, Dict, Any


class AnalyticsSummary(BaseModel):
    total_records: int
    total_routes: int
    average_vehicle_count: float
    average_speed: float
    average_congestion: float
    peak_route: str | None
    busiest_hour: int | None


class RouteComparison(BaseModel):
    route_id: str
    total_vehicle_count: int
    average_speed: float
    average_congestion: float