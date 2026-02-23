import os
from contextlib import asynccontextmanager
from typing import Dict, List, Optional

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# --- Model Loading ---
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.joblib")
model_data = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan event handler for the FastAPI application."""
    global model_data
    try:
        model_data = joblib.load(MODEL_PATH)
        print("Model loaded successfully.")
    except Exception as e:
        print(f"Error loading model: {e}")
    yield

# --- API Setup ---
app = FastAPI(
    title="Navi Mumbai House Price Predictor",
    description="API for predicting house prices in Navi Mumbai based on machine learning.",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Schemas ---
class HouseFeatures(BaseModel):
    location: str = Field(..., description="The locality in Navi Mumbai (e.g., Vashi, Kharghar)")
    area_sqft: float = Field(..., gt=0, description="Total area of the house in square feet")
    bhk: int = Field(..., gt=0, description="Number of bedrooms (BHK)")
    bathrooms: int = Field(..., gt=0, description="Number of bathrooms")
    floor: int = Field(..., ge=0, description="Floor number of the house")
    total_floors: int = Field(..., gt=0, description="Total number of floors in the building")
    age_of_property: int = Field(..., ge=0, description="Age of the property in years")
    parking: int = Field(..., ge=0, le=1, description="Availability of parking (0 for No, 1 for Yes)")
    lift: int = Field(..., ge=0, le=1, description="Availability of lift (0 for No, 1 for Yes)")

class PricePrediction(BaseModel):
    predicted_price: float
    formatted_price: str
    currency: str = "INR"

# --- Endpoints ---
@app.get("/")
async def root():
    """Health check endpoint."""
    return {"status": "online", "message": "Navi Mumbai House Price Predictor API is running."}

@app.get("/locations")
async def get_locations():
    """Returns the list of supported locations."""
    if model_data is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    locations = list(model_data["label_encoders"]["location"].classes_)
    return {"locations": sorted(locations)}

@app.post("/predict", response_model=PricePrediction)
async def predict_price(features: HouseFeatures):
    """
    Predicts the house price based on input features.
    """
    if model_data is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    try:
        # Prepare data for prediction
        input_data = features.dict()
        df = pd.DataFrame([input_data])
        
        # Encode categorical columns
        encoders = model_data["label_encoders"]
        for col, encoder in encoders.items():
            if col in df.columns:
                try:
                    df[col] = encoder.transform(df[col].astype(str))
                except ValueError:
                    # If location name is not found in training data
                    # Use a default value or raise error
                    # For simplicity, we'll raise an error if location not found
                    raise HTTPException(status_code=400, detail=f"Location '{input_data[col]}' not found in supported locations.")

        # Scale features
        scaler = model_data["scaler"]
        df_scaled = scaler.transform(df[model_data["features"]])
        
        # Predict
        prediction = model_data["model"].predict(df_scaled)[0]
        
        # Format price for display (Indian numbering system)
        def format_indian_currency(num):
            s = str(int(num))
            if len(s) <= 3: return s
            first_part = s[-3:]
            remaining = s[:-3]
            res = ""
            while len(remaining) > 2:
                res = "," + remaining[-2:] + res
                remaining = remaining[:-2]
            return remaining + res + "," + first_part

        return PricePrediction(
            predicted_price=float(prediction),
            formatted_price=f"₹{format_indian_currency(prediction)}"
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    # Use environment port for deployment (Render)
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
