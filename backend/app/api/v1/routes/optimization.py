from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.response import success_response
from app.core.exceptions import BadRequestException
from app.services.optimization_service import OptimizationService


router = APIRouter(prefix="/optimization", tags=["Mobility Optimization"])


@router.get("/recommendations/{route_id}")
def get_recommendations(
    route_id: str,
    db: Session = Depends(get_db)
):
    try:
        data = OptimizationService.generate_recommendations(db, route_id)
        return success_response("Mobility recommendations generated successfully", data)
    except ValueError as e:
        raise BadRequestException(str(e))