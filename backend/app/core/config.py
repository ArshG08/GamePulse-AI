from pathlib import Path

BASE_DIR = Path(
    __file__
).resolve().parent.parent.parent

MODEL_DIR = BASE_DIR.parent / "models"

PREDICTION_DIR = BASE_DIR.parent / "predictions"