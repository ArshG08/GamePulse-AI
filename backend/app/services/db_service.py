from app.database.database import (
    SessionLocal
)

from app.models.player import (
    PlayerPrediction
)


def save_prediction(
    result,
    request_data
):

    db = SessionLocal()

    prediction = PlayerPrediction(

        region=request_data["region"],

        player_type=request_data["player_type"],

        segment_name=result[
            "segment_name"
        ],

        predicted_reason=result[
            "predicted_reason"
        ],

        recommendation=result[
            "recommended_action"
        ],

        priority=result[
            "priority"
        ],

        churn_probability=result[
            "churn_probability"
        ],

        retention_score=result[
            "retention_score"
        ]
    )

    db.add(
        prediction
    )

    db.commit()

    db.refresh(
        prediction
    )

    db.close()

    return prediction.id