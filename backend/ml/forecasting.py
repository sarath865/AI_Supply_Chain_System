import pandas as pd
from sklearn.ensemble import RandomForestRegressor


def forecast_demand(df):

    X = df[['inventory', 'supplier_delay', 'promotion']]
    y = df['sales']

    model = RandomForestRegressor(
        n_estimators=100,
        random_state=42
    )

    model.fit(X, y)

    latest = X.tail(1)

    prediction = model.predict(latest)

    return prediction.tolist()