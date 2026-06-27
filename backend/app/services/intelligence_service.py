import pandas as pd


from app.ml.model_loader import (
    churn_model,
    reason_model,
    reason_encoder,
    segment_model,
    segment_scaler
)
from app.services.db_service import (
    save_prediction
)
def preprocess_input(
    request_data,
    expected_features
):

    df = pd.DataFrame(
        [request_data]
    )

    categorical_cols = [

        "region",

        "age_group",

        "device_tier",

        "player_type"
    ]

    df = pd.get_dummies(

        df,

        columns=categorical_cols,

        drop_first=True
    )

    df = df.reindex(

        columns=expected_features,

        fill_value=0
    )

    return df
def preprocess_input(
    request_data,
    expected_features
):

    df = pd.DataFrame(
        [request_data]
    )

    categorical_cols = [

        "region",

        "age_group",

        "device_tier",

        "player_type"
    ]

    df = pd.get_dummies(

        df,

        columns=categorical_cols,

        drop_first=True
    )

    df = df.reindex(

        columns=expected_features,

        fill_value=0
    )

    return df
def get_recommendation(
    reason
):

    mapping = {

        "MATCHMAKING":
        "Matchmaking Adjustment",

        "PERFORMANCE":
        "Performance Optimization Guide",

        "CONTENT_FATIGUE":
        "New Content Recommendation",

        "SOCIAL_ISOLATION":
        "Guild Invitation Campaign",

        "PROGRESSION_STAGNATION":
        "XP Boost Event"
    }

    return mapping.get(
        reason,
        "General Retention Campaign"
    )
def get_priority(
    churn_probability
):

    if churn_probability >= 0.90:
        return "CRITICAL"

    if churn_probability >= 0.75:
        return "HIGH"

    if churn_probability >= 0.50:
        return "MEDIUM"

    return "LOW"
SEGMENT_MAPPING = {

    0:
    "Casual Weekend Player",

    1:
    "Competitive Regular",

    2:
    "Social Veteran",

    3:
    "At Risk Active",

    4:
    "Competitive Hardcore"
}
def predict_intelligence(
    request_data
):

    churn_features = preprocess_input(
        request_data,
        churn_model.feature_names_in_
    )

    churn_prediction = int(
        churn_model.predict(
            churn_features
        )[0]
    )

    churn_probability = float(
        churn_model.predict_proba(
            churn_features
        )[0][1]
    )

    reason_features = preprocess_input(
        request_data,
        reason_model.feature_names_in_
    )

    encoded_reason = int(
        reason_model.predict(
            reason_features
        )[0]
    )

    predicted_reason = (
        reason_encoder.inverse_transform(
            [encoded_reason]
        )[0]
    )

    segment_features = preprocess_input(
        request_data,
        reason_model.feature_names_in_
    )

    scaled_features = (
        segment_scaler.transform(
            segment_features
        )
    )

    segment_id = int(
        segment_model.predict(
            scaled_features
        )[0]
    )

    segment_name = (
        SEGMENT_MAPPING.get(
            segment_id,
            "Unknown"
        )
    )

    recommendation = (
        get_recommendation(
            predicted_reason
        )
    )

    priority = (
        get_priority(
            churn_probability
        )
    )

    retention_score = round(
        (1 - churn_probability) * 100,
        2
    )
    prediction_id = save_prediction(
    result={
        "segment_name": segment_name,
        "predicted_reason": predicted_reason,
        "recommended_action": recommendation,
        "priority": priority,
        "churn_probability": round(
            churn_probability,
            4
        ),
        "retention_score": retention_score
    },
    request_data=request_data
)

    return {

        "churn_prediction":
        churn_prediction,

        "churn_probability":
        round(
            churn_probability,
            4
        ),

        "predicted_reason":
        predicted_reason,

        "segment_id":
        segment_id,

        "prediction_id":
        prediction_id,

        "segment_name":
        segment_name,

        "recommended_action":
        recommendation,

        "priority":
        priority,

        "retention_score":
        retention_score
        
    }