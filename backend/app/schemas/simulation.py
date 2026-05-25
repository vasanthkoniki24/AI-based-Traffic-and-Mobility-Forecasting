from enum import Enum
from typing import Optional

from pydantic import BaseModel


class ScenarioType(str, Enum):
    traffic_increase = "traffic_increase"
    road_block = "road_block"
    accident = "accident"
    heavy_rain = "heavy_rain"
    event_traffic = "event_traffic"


class SimulationRequest(BaseModel):
    route_id: str
    scenario_type: ScenarioType
    increase_percent: Optional[int] = 0