from sklearn.ensemble import RandomForestClassifier

def predict_risk(df):

    df["risk"] = (df["inventory"] < 420).astype(int)

    X = df[["inventory", "supplier_delay", "promotion"]]
    y = df["risk"]

    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42
    )

    model.fit(X, y)

    latest = X.tail(1)

    prediction = model.predict(latest)

    if prediction[0] == 1:
        return "High Risk"
    else:
        return "Low Risk"