from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.traffic_record import TrafficRecord


class SimulationService:

    @staticmethod
    def run_simulation(db: Session, route_id: str, scenario_type: str, impact_percentage: float):
        stats = (
            db.query(
                func.avg(TrafficRecord.vehicle_count).label("avg_vehicle"),
                func.avg(TrafficRecord.congestion_level).label("avg_congestion"),
                func.avg(TrafficRecord.avg_speed).label("avg_speed"),
            )
            .filter(TrafficRecord.route_id == route_id)
            .first()
        )

        if not stats or stats.avg_vehicle is None:
            raise ValueError("Route data not found")

        avg_vehicle = float(stats.avg_vehicle or 0)
        avg_congestion = float(stats.avg_congestion or 0)
        avg_speed = float(stats.avg_speed or 0)

        scenario_multiplier = {
            "road_closure": 1.6,
            "heavy_rain": 1.35,
            "festival_event": 1.5,
            "vehicle_load_increase": 1 + (impact_percentage / 100),
        }.get(scenario_type)

        if scenario_multiplier is None:
            raise ValueError("Invalid scenario type")

        estimated_vehicle = avg_vehicle * scenario_multiplier
        estimated_congestion = min(avg_congestion * scenario_multiplier, 100)

        speed_drop = max(avg_speed * (scenario_multiplier - 1), 5)
        estimated_delay = round(speed_drop * 1.5, 2)

        if estimated_congestion >= 75:
            impact = "High"
            recommendation = "Avoid this route or redirect through alternative routes."
        elif estimated_congestion >= 50:
            impact = "Medium"
            recommendation = "Travel outside peak hours to reduce delay."
        else:
            impact = "Low"
            recommendation = "Route is manageable with minor delay."

        return {
            "route_id": route_id,
            "scenario_type": scenario_type,
            "estimated_vehicle_increase": round(estimated_vehicle, 2),
            "estimated_delay_minutes": estimated_delay,
            "congestion_impact": impact,
            "recommendation": recommendation,
        }