from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float

from app.database.database import Base


class PlayerPrediction(
    Base
):

    __tablename__ = "player_predictions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    region = Column(
        String
    )

    player_type = Column(
        String
    )

    segment_name = Column(
        String
    )

    predicted_reason = Column(
        String
    )

    recommendation = Column(
        String
    )

    priority = Column(
        String
    )

    churn_probability = Column(
        Float
    )

    retention_score = Column(
        Float
    )