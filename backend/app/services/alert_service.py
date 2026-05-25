from sqlalchemy.orm import Session

from app.models.alert import TrafficAlert


class AlertService:

    @staticmethod
    def create_alert(
        db: Session,
        route_id: str,
        alert_type: str,
        severity: str,
        message: str,
        confidence: float
    ):
        alert = TrafficAlert(
            route_id=route_id,
            alert_type=alert_type,
            severity=severity,
            message=message,
            confidence=confidence,
        )

        db.add(alert)
        db.commit()
        db.refresh(alert)

        return alert