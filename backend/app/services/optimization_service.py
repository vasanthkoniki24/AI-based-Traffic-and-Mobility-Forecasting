from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.traffic_record import TrafficRecord


class OptimizationService:

    @staticmethod
    def generate_recommendations(
        db: Session,
        route_id: str
    ):

        records = (
            db.query(TrafficRecord)
            .filter(TrafficRecord.route_id == route_id)
            .all()
        )

        # Graceful handling
        if not records:

            available_routes = (
                db.query(TrafficRecord.route_id)
                .distinct()
                .all()
            )

            return {
                "success": False,
                "message": f"No traffic data found for route '{route_id}'",
                "available_routes": [
                    r.route_id
                    for r in available_routes
                ],
                "recommendations": []
            }

        # Numeric calculations
        avg_vehicle = sum(
            r.vehicle_count or 0
            for r in records
        ) / len(records)

        avg_speed = sum(
            r.avg_speed or 0
            for r in records
        ) / len(records)

        # Convert congestion labels to score
        congestion_mapping = {
            "Low": 25,
            "Medium": 50,
            "High": 75,
            "Severe": 95
        }

        congestion_scores = []

        for r in records:

            level = str(
                r.congestion_level
            ).strip()

            congestion_scores.append(
                congestion_mapping.get(level, 0)
            )

        avg_congestion = (
            sum(congestion_scores)
            / len(congestion_scores)
        )

        recommendations = []

        # AI recommendations
        if avg_congestion >= 75:

            recommendations.append(
                "High congestion route detected."
            )

            recommendations.append(
                "Suggest alternative routes during peak hours."
            )

            recommendations.append(
                "Redirect traffic through less loaded nearby routes."
            )

            recommendations.append(
                "Travel after 10 PM to reduce travel time by approximately 25%."
            )

        elif avg_congestion >= 50:

            recommendations.append(
                "Moderate congestion detected."
            )

            recommendations.append(
                "Avoid 8 AM - 10 AM and 5 PM - 8 PM."
            )

            recommendations.append(
                "Use route load balancing during office peak hours."
            )

        else:

            recommendations.append(
                "Route is currently stable."
            )

            recommendations.append(
                "Normal travel recommended."
            )

        # Speed recommendations
        if avg_speed < 25:

            recommendations.append(
                "Average speed is critically low."
            )

            recommendations.append(
                "Possible bottleneck or severe traffic zone."
            )

        elif avg_speed < 40:

            recommendations.append(
                "Traffic flow is moderate."
            )

        else:

            recommendations.append(
                "Average speed is acceptable for this route."
            )

        return {
            "success": True,
            "route_id": route_id,
            "total_records": len(records),
            "average_vehicle_count": round(avg_vehicle, 2),
            "average_speed": round(avg_speed, 2),
            "average_congestion_score": round(avg_congestion, 2),
            "recommendations": recommendations
        }