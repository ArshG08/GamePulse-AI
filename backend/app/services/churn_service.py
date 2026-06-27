import pandas as pd

from app.ml.model_loader import (
    churn_model
)


def predict_churn(
    request_data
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

    expected_features = list(
        churn_model.feature_names_in_
    )

    df = df.reindex(

        columns=expected_features,

        fill_value=0
    )

    prediction = (

        churn_model.predict(
            df
        )[0]
    )

    probability = (

        churn_model.predict_proba(
            df
        )[0][1]
    )

    return {

        "churn_prediction":
        int(prediction),

        "churn_probability":
        round(
            float(probability),
            4
        )
    }