import pandas as pd
from sqlalchemy.orm import Session
from sklearn.ensemble import IsolationForest

from app.models.traffic_record import TrafficRecord


class AnomalyService:

    @staticmethod
    def detect_anomalies(
        db: Session,
        route_id: str | None = None
    ):

        query = db.query(TrafficRecord)

        if route_id:
            query = query.filter(
                TrafficRecord.route_id == route_id
            )

        records = query.order_by(
            TrafficRecord.timestamp
        ).all()

        # Graceful handling for very small datasets
        if len(records) < 3:
            return {
                "success": False,
                "message": "Minimum 3 records required for anomaly detection",
                "data": []
            }

        df = pd.DataFrame([
            {
                "timestamp": r.timestamp,
                "route_id": r.route_id,
                "vehicle_count": r.vehicle_count,
                "avg_speed": r.avg_speed or 0,
                "congestion_level": (
                    r.congestion_level
                    if isinstance(r.congestion_level, (int, float))
                    else 0
                ),
            }
            for r in records
        ])

        # Feature engineering
        features = df[
            [
                "vehicle_count",
                "avg_speed",
                "congestion_level"
            ]
        ]

        # Dynamic contamination handling
        contamination = 0.08

        if len(df) < 10:
            contamination = 0.30

        # Isolation Forest model
        model = IsolationForest(
            contamination=contamination,
            random_state=42
        )

        df["prediction"] = model.fit_predict(features)

        df["score"] = model.decision_function(features)

        anomalies = df[df["prediction"] == -1]

        results = []

        avg_vehicle_count = df["vehicle_count"].mean()

        confidence = (
            "High"
            if len(df) >= 10
            else "Low"
        )

        for _, row in anomalies.iterrows():

            if row["vehicle_count"] > avg_vehicle_count:
                anomaly_type = "Sudden traffic spike"
            else:
                anomaly_type = "Unexpected low traffic"

            results.append({
                "timestamp": str(row["timestamp"]),
                "route_id": row["route_id"],
                "vehicle_count": int(row["vehicle_count"]),
                "avg_speed": float(row["avg_speed"]),
                "anomaly_score": round(
                    float(row["score"]),
                    4
                ),
                "anomaly_type": anomaly_type,
                "confidence": confidence,
                "description": (
                    f"{anomaly_type} detected "
                    f"on route {row['route_id']}"
                )
            })

        return {
            "success": True,
            "message": "Anomaly detection completed successfully",
            "total_records": len(df),
            "anomalies_detected": len(results),
            "confidence": confidence,
            "data": results
        }