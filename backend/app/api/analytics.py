from fastapi import APIRouter

from app.database.database import (
    SessionLocal
)

from app.models.player import (
    PlayerPrediction
)

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)
@router.get(
    "/summary"
)
def analytics_summary():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    total_players = len(
        predictions
    )

    critical_players = len(

        [
            p
            for p in predictions
            if p.priority
            ==
            "CRITICAL"
        ]
    )

    avg_retention = round(

        sum(

            p.retention_score

            for p in predictions

        )

        / max(
            total_players,
            1
        ),

        2
    )

    db.close()

    return {

        "total_predictions":
        total_players,

        "critical_players":
        critical_players,

        "average_retention":
        avg_retention
    }
@router.get(
    "/segments"
)
def segment_analytics():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    segment_counts = {}

    for p in predictions:

        segment_counts[
            p.segment_name
        ] = (

            segment_counts.get(
                p.segment_name,
                0
            )
            + 1
        )

    db.close()

    return segment_counts
@router.get(
    "/reasons"
)
def reason_analytics():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    reason_counts = {}

    for p in predictions:

        reason_counts[
            p.predicted_reason
        ] = (

            reason_counts.get(
                p.predicted_reason,
                0
            )
            + 1
        )

    db.close()

    return reason_counts
@router.get(
    "/priorities"
)
def priority_analytics():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    priority_counts = {}

    for p in predictions:

        priority_counts[
            p.priority
        ] = (

            priority_counts.get(
                p.priority,
                0
            )
            + 1
        )

    db.close()

    return priority_counts
@router.get("/dashboard")
def dashboard_analytics():

    db = SessionLocal()

    predictions = (
        db.query(
            PlayerPrediction
        ).all()
    )

    total_predictions = len(
        predictions
    )

    critical_players = sum(
        1
        for p in predictions
        if p.priority == "CRITICAL"
    )

    average_retention = round(
        sum(
            p.retention_score
            for p in predictions
        )
        / total_predictions,
        2
    ) if total_predictions > 0 else 0

    segment_counts = {}

    reason_counts = {}

    priority_counts = {}

    for p in predictions:

        segment_counts[
            p.segment_name
        ] = (
            segment_counts.get(
                p.segment_name,
                0
            )
            + 1
        )

        reason_counts[
            p.predicted_reason
        ] = (
            reason_counts.get(
                p.predicted_reason,
                0
            )
            + 1
        )

        priority_counts[
            p.priority
        ] = (
            priority_counts.get(
                p.priority,
                0
            )
            + 1
        )

    db.close()

    return {

        "summary": {

            "total_predictions":
            total_predictions,

            "critical_players":
            critical_players,

            "average_retention":
            average_retention
        },

        "segments":
        segment_counts,

        "reasons":
        reason_counts,

        "priorities":
        priority_counts
    }