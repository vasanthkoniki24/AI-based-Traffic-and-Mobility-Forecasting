from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.core.database import get_db

from app.core.response import (
    success_response
)

from app.services.geospatial_service import (
    GeospatialService
)



router = APIRouter(
    prefix="/geospatial",
    tags=["Geospatial Analytics"]
)


@router.get("/heatmap")
def heatmap_data(
    db: Session = Depends(get_db)
):

    data = (
        GeospatialService
        .generate_heatmap_data(db)
    )

    return success_response(
        "Heatmap data fetched successfully",
        data
    )