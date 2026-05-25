from sqlalchemy import Column, Integer, String, Float, DateTime
from app.core.database import Base


class TrafficAnomaly(Base):
    __tablename__ = "traffic_anomalies"

    id = Column(Integer, primary_key=True, index=True)

    timestamp = Column(DateTime, nullable=False)
    route_id = Column(String, nullable=False)

    vehicle_count = Column(Integer, nullable=False)
    anomaly_score = Column(Float, nullable=False)

    anomaly_type = Column(String, nullable=False)
    description = Column(String, nullable=False)