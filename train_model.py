import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import GradientBoostingRegressor
import joblib
import pickle

# Configuration
TASK_TYPE = "regression"
TARGET_COLUMN = "actual_price"
FEATURES = ["location", "area_sqft", "bhk", "bathrooms", "floor", "total_floors", "age_of_property", "parking", "lift"]
TEST_SPLIT = 0.2

print(f"Loading dataset...")
df = pd.read_csv("navi_mumbai_real_estate_uncleaned_2500_cleaned.csv")

X = df[FEATURES].copy()
y = df[TARGET_COLUMN]

# Encode categoricals and save encoders
label_encoders = {}
for col in X.select_dtypes(include=['object']).columns:
    le = LabelEncoder()
    X[col] = le.fit_transform(X[col].astype(str))
    label_encoders[col] = le

# Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train/test split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=TEST_SPLIT, random_state=42)

# Train Gradient Boosting Regressor
print(f"Training GradientBoostingRegressor...")
model = GradientBoostingRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

score = model.score(X_test, y_test)
print(f"Test R2 Score: {score:.4f}")

# Save model, scaler, and encoders
model_data = {
    "model": model,
    "scaler": scaler,
    "label_encoders": label_encoders,
    "features": FEATURES,
    "target": TARGET_COLUMN
}

joblib.dump(model_data, "model.joblib")
print("Saved: model.joblib")
