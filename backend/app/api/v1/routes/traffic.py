from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Query
)

from sqlalchemy.orm import Session



from app.core.database import get_db
from app.core.response import success_response
from app.core.exceptions import (
    BadRequestException,
    NotFoundException
)

from app.services.upload_service import UploadService

from app.models.traffic_record import TrafficRecord

from app.schemas.traffic import (
    TrafficRecordResponse
)


router = APIRouter(
    prefix="/traffic",
    tags=["Traffic Data"]
)


@router.post("/upload")
async def upload_traffic_dataset(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload and process traffic dataset CSV
    """

    try:

        if not file.filename.endswith(".csv"):
            raise BadRequestException(
                "Only CSV files are allowed"
            )

        result = await UploadService.save_and_process_csv(
            file,
            db
        )

        return success_response(
            "Dataset uploaded successfully",
            result
        )

    except ValueError as e:
        raise BadRequestException(str(e))

    except Exception as e:
        raise BadRequestException(
            f"Upload failed: {str(e)}"
        )


@router.get(
    "/",
    response_model=list[TrafficRecordResponse]
)
def get_traffic_records(
    route_id: str | None = None,
    limit: int = Query(
        default=100,
        le=1000
    ),
    db: Session = Depends(get_db)
):
    """
    Fetch traffic records
    """

    try:

        query = db.query(TrafficRecord)

        if route_id:
            query = query.filter(
                TrafficRecord.route_id == route_id
            )

        records = (
            query
            .order_by(
                TrafficRecord.timestamp.desc()
            )
            .limit(limit)
            .all()
        )

        return records

    except Exception as e:
        raise BadRequestException(
            f"Failed to fetch records: {str(e)}"
        )


@router.get("/routes")
def get_routes(
    db: Session = Depends(get_db)
):
    """
    Fetch distinct route IDs
    """

    try:

        routes = (
            db.query(
                TrafficRecord.route_id
            )
            .distinct()
            .all()
        )

        return success_response(
            "Routes fetched successfully",
            [r.route_id for r in routes]
        )

    except Exception as e:
        raise BadRequestException(
            f"Failed to fetch routes: {str(e)}"
        )


@router.get("/{record_id}")
def get_traffic_record_by_id(
    record_id: int,
    db: Session = Depends(get_db)
):
    """
    Fetch single traffic record
    """

    record = (
        db.query(TrafficRecord)
        .filter(
            TrafficRecord.id == record_id
        )
        .first()
    )

    if not record:
        raise NotFoundException(
            "Traffic record not found"
        )

    return success_response(
        "Traffic record fetched successfully",
        record
    )


@router.delete("/{record_id}")
def delete_traffic_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete traffic record
    Admin only access
    """

    try:

        record = (
            db.query(TrafficRecord)
            .filter(
                TrafficRecord.id == record_id
            )
            .first()
        )

        if not record:
            raise NotFoundException(
                "Traffic record not found"
            )

        db.delete(record)

        db.commit()

        return success_response(
            "Traffic record deleted successfully"
        )

    except Exception as e:
        raise BadRequestException(
            f"Delete failed: {str(e)}"
        )