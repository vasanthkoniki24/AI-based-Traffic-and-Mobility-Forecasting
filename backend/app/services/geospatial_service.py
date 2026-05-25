from sqlalchemy.orm import Session

from app.models.traffic_record import (
    TrafficRecord
)


class GeospatialService:

    @staticmethod
    def generate_heatmap_data(
        db: Session
    ):

        records = (
            db.query(TrafficRecord)
            .all()
        )

        result = []

        for r in records:

            result.append({
                "latitude": r.latitude,
                "longitude": r.longitude,
                "vehicle_count": r.vehicle_count,
                "congestion_level": r.congestion_level,
                "route_id": r.route_id,
            })

        return result