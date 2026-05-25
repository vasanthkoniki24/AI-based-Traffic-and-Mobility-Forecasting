from fastapi import (
    APIRouter,
    Depends
)

from fastapi.responses import FileResponse

from sqlalchemy.orm import Session

from app.core.database import get_db

from app.services.report_service import (
    ReportService
)




router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)


@router.get("/traffic")
def export_report(
    db: Session = Depends(get_db)
):

    file_path = (
        ReportService
        .export_traffic_report(db)
    )

    return FileResponse(
        path=file_path,
        filename="traffic_report.xlsx",
        media_type=(
            "application/vnd.openxmlformats-"
            "officedocument.spreadsheetml.sheet"
        )
    )