from sqlalchemy import Column, Integer, String, DateTime, Float
from sqlalchemy.sql import func
from app.core.database import Base


class TrafficAlert(Base):
    __tablename__ = "traffic_alerts"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String, nullable=False)
    alert_type = Column(String, nullable=False)
    severity = Column(String, nullable=False)

    message = Column(String, nullable=False)
    confidence = Column(Float, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())