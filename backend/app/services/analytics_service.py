from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from app.models.traffic_record import TrafficRecord


class AnalyticsService:

    @staticmethod
    def get_summary(db: Session):
        total_records = db.query(func.count(TrafficRecord.id)).scalar() or 0
        total_routes = db.query(func.count(func.distinct(TrafficRecord.route_id))).scalar() or 0

        avg_vehicle = db.query(func.avg(TrafficRecord.vehicle_count)).scalar() or 0
        avg_speed = db.query(func.avg(TrafficRecord.avg_speed)).scalar() or 0
        avg_congestion = db.query(func.avg(TrafficRecord.congestion_level)).scalar() or 0

        peak_route_row = (
            db.query(
                TrafficRecord.route_id,
                func.sum(TrafficRecord.vehicle_count).label("total")
            )
            .group_by(TrafficRecord.route_id)
            .order_by(func.sum(TrafficRecord.vehicle_count).desc())
            .first()
        )

        busiest_hour_row = (
            db.query(
                extract("hour", TrafficRecord.timestamp).label("hour"),
                func.sum(TrafficRecord.vehicle_count).label("total")
            )
            .group_by("hour")
            .order_by(func.sum(TrafficRecord.vehicle_count).desc())
            .first()
        )

        return {
            "total_records": total_records,
            "total_routes": total_routes,
            "average_vehicle_count": round(float(avg_vehicle), 2),
            "average_speed": round(float(avg_speed), 2),
            "average_congestion": round(float(avg_congestion), 2),
            "peak_route": peak_route_row.route_id if peak_route_row else None,
            "busiest_hour": int(busiest_hour_row.hour) if busiest_hour_row else None,
        }

    @staticmethod
    def route_comparison(db: Session):
        rows = (
            db.query(
                TrafficRecord.route_id,
                func.sum(TrafficRecord.vehicle_count).label("total_vehicle_count"),
                func.avg(TrafficRecord.avg_speed).label("average_speed"),
                func.avg(TrafficRecord.congestion_level).label("average_congestion"),
            )
            .group_by(TrafficRecord.route_id)
            .all()
        )

        return [
            {
                "route_id": row.route_id,
                "total_vehicle_count": int(row.total_vehicle_count or 0),
                "average_speed": round(float(row.average_speed or 0), 2),
                "average_congestion": round(float(row.average_congestion or 0), 2),
            }
            for row in rows
        ]

    @staticmethod
    def peak_hour_analysis(db: Session):
        rows = (
            db.query(
                extract("hour", TrafficRecord.timestamp).label("hour"),
                func.avg(TrafficRecord.vehicle_count).label("avg_vehicle_count"),
                func.avg(TrafficRecord.congestion_level).label("avg_congestion"),
            )
            .group_by("hour")
            .order_by("hour")
            .all()
        )

        return [
            {
                "hour": int(row.hour),
                "avg_vehicle_count": round(float(row.avg_vehicle_count or 0), 2),
                "avg_congestion": round(float(row.avg_congestion or 0), 2),
            }
            for row in rows
        ]