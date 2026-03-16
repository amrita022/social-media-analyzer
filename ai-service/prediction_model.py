# ============================================================
# ai-service/prediction_model.py — ML Trend Prediction
# Uses Random Forest + Linear Regression for forecasting
# ============================================================
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression


def predict_trends(historical_data: list, days_ahead: int = 7) -> list:
    """
    Predicts future trend values using Random Forest.

    Args:
        historical_data: list of past frequency values e.g. [40000, 55000, 65000]
        days_ahead: how many future days to predict

    Returns:
        list of predicted values for next `days_ahead` days
    """
    if len(historical_data) < 2:
        # Not enough data — use simple linear extrapolation
        start = historical_data[0] if historical_data else 1000
        return [int(start * (1 + 0.05 * i)) for i in range(1, days_ahead + 1)]

    # Create feature/label arrays from time indices
    X = np.array(range(len(historical_data))).reshape(-1, 1)
    y = np.array(historical_data)

    # Train Random Forest
    rf_model = RandomForestRegressor(n_estimators=100, random_state=42)
    rf_model.fit(X, y)

    # Also train Linear Regression for ensemble
    lr_model = LinearRegression()
    lr_model.fit(X, y)

    # Predict future indices
    future_X = np.array(range(len(historical_data), len(historical_data) + days_ahead)).reshape(-1, 1)

    rf_preds = rf_model.predict(future_X)
    lr_preds = lr_model.predict(future_X)

    # Ensemble: average both models
    predictions = ((rf_preds + lr_preds) / 2).tolist()

    # Round to integers and ensure no negative values
    return [max(0, int(round(p))) for p in predictions]


# ---- Quick test ----
if __name__ == "__main__":
    sample = [40000, 55000, 65000, 72000, 80000]
    print("Predictions:", predict_trends(sample))
