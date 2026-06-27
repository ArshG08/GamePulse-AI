import joblib

from app.core.config import MODEL_DIR

print(
    "Loading GamePulse Models..."
)

churn_model = joblib.load(
    MODEL_DIR / "churn_model.pkl"
)

reason_model = joblib.load(
    MODEL_DIR / "best_reason_model.pkl"
)

segment_model = joblib.load(
    MODEL_DIR / "segment_model.pkl"
)

segment_scaler = joblib.load(
    MODEL_DIR / "segment_scaler.pkl"
)

reason_encoder = joblib.load(
    MODEL_DIR / "reason_encoder.pkl"
)

reason_feature_columns = joblib.load(
    MODEL_DIR /
    "reason_feature_columns.pkl"
)

segment_feature_columns = joblib.load(
    MODEL_DIR /
    "segment_feature_columns.pkl"
)

print(
    "All Models Loaded Successfully"
)