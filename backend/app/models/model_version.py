from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime
)

from datetime import datetime

from app.core.database import Base


class ModelVersion(Base):

    __tablename__ = "model_versions"

    id = Column(
        Integer,
        primary_key=True
    )

    route_id = Column(String)

    model_type = Column(String)

    version = Column(String)

    model_path = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )