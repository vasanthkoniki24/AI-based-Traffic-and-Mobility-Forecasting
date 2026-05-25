import pandas as pd

from sqlalchemy.orm import Session

from app.models.traffic_record import (
    TrafficRecord
)


class ReportService:

    @staticmethod
    def export_traffic_report(
        db: Session
    ):

        records = db.query(
            TrafficRecord
        ).all()

        data = []

        for r in records:

            data.append({
                "route_id": r.route_id,
                "vehicle_count": r.vehicle_count,
                "avg_speed": r.avg_speed,
                "congestion_level": r.congestion_level,
                "timestamp": r.timestamp,
            })

        df = pd.DataFrame(data)

        file_path = "traffic_report.xlsx"

        df.to_excel(
            file_path,
            index=False
        )

        return file_path