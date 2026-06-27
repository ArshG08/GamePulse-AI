from fastapi import APIRouter

from app.schemas.churn import (
    ChurnPredictionRequest
)

from app.services.churn_service import (
    predict_churn
)

router = APIRouter(
    prefix="/predict",
    tags=["Prediction"]
)


@router.post(
    "/churn"
)
def churn_prediction(

    request:
    ChurnPredictionRequest

):

    return predict_churn(
        request.dict()
    )