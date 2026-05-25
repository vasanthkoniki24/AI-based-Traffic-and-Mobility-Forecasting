from sqlalchemy import Column, Integer, String, Float, DateTime
from app.core.database import Base


class TrafficRecord(Base):
    __tablename__ = "traffic_records"

    id = Column(Integer, primary_key=True, index=True)

    timestamp = Column(DateTime, nullable=False, index=True)
    location_id = Column(String, nullable=False, index=True)
    route_id = Column(String, nullable=False, index=True)

    vehicle_count = Column(Integer, nullable=False)
    avg_speed = Column(Float, nullable=True)
    congestion_level = Column(Float, nullable=True)

    weather = Column(String, nullable=True)
    temperature = Column(Float, nullable=True)
    rainfall = Column(Float, nullable=True)

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)