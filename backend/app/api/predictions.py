from fastapi import APIRouter

from app.database.database import SessionLocal

from app.models.player import PlayerPrediction

router = APIRouter(
    prefix="/predictions",
    tags=["Predictions"]
)


@router.get("/")
def get_predictions():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    results = []

    for p in predictions:

        results.append({

            "id": p.id,

            "region": p.region,

            "player_type": p.player_type,

            "segment_name": p.segment_name,

            "predicted_reason": p.predicted_reason,

            "recommendation": p.recommendation,

            "priority": p.priority,

            "churn_probability":
            p.churn_probability,

            "retention_score":
            p.retention_score
        })

    db.close()

    return results


@router.get("/{prediction_id}")
def get_prediction(
    prediction_id: int
):

    db = SessionLocal()

    prediction = (

        db.query(
            PlayerPrediction
        )

        .filter(
            PlayerPrediction.id
            ==
            prediction_id
        )

        .first()
    )

    db.close()

    if prediction is None:

        return {

            "error":
            "Prediction not found"
        }

    return {

        "id":
        prediction.id,

        "region":
        prediction.region,

        "player_type":
        prediction.player_type,

        "segment_name":
        prediction.segment_name,

        "predicted_reason":
        prediction.predicted_reason,

        "recommendation":
        prediction.recommendation,

        "priority":
        prediction.priority,

        "churn_probability":
        prediction.churn_probability,

        "retention_score":
        prediction.retention_score
    }