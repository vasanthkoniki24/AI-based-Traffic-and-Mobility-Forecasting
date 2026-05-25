from fastapi import APIRouter

from app.schemas.simulation import (
    SimulationRequest,
    ScenarioType
)

router = APIRouter(
    prefix="/simulation",
    tags=["Scenario Simulation"]
)


@router.post("/")
def run_simulation(payload: SimulationRequest):

    congestion = "Low"
    delay = 5

    if payload.scenario_type == ScenarioType.traffic_increase:
        congestion = "High"
        delay = 20

    elif payload.scenario_type == ScenarioType.road_block:
        congestion = "Very High"
        delay = 35

    elif payload.scenario_type == ScenarioType.accident:
        congestion = "Severe"
        delay = 45

    elif payload.scenario_type == ScenarioType.heavy_rain:
        congestion = "High"
        delay = 25

    elif payload.scenario_type == ScenarioType.event_traffic:
        congestion = "Medium"
        delay = 15

    return {
        "success": True,
        "message": "Simulation completed successfully",
        "data": {
            "route_id": payload.route_id,
            "scenario_type": payload.scenario_type,
            "predicted_congestion": congestion,
            "estimated_delay_minutes": delay,
            "traffic_change_percent": payload.increase_percent
        }
    }