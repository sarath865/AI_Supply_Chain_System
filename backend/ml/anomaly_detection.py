from sklearn.ensemble import IsolationForest

def detect_anomalies(df):

    X = df[["sales", "inventory"]]

    model = IsolationForest(
        contamination=0.2,
        random_state=42
    )

    df["anomaly"] = model.fit_predict(X)

    anomalies = df[df["anomaly"] == -1]

    return anomalies[["date", "sales", "inventory"]].to_dict(
        orient="records"
    )