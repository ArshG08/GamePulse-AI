from fastapi import APIRouter

from app.schemas.intelligence import (
    IntelligenceRequest
)

from app.services.intelligence_service import (
    predict_intelligence
)

router = APIRouter(

    prefix="/predict",

    tags=["Intelligence"]
)


@router.post(
    "/intelligence"
)
def intelligence_prediction(

    request:
    IntelligenceRequest
):

    return predict_intelligence(
        request.dict()
    )