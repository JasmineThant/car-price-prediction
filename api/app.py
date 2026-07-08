from fastapi import FastAPI
from pydantic import BaseModel
from pathlib import Path
import pandas as pd
import joblib

app = FastAPI()

model = joblib.load("car_prediction_model.pkl")

BASE_DIR = Path(__file__).resolve().parent
csv_path = BASE_DIR.parent / "data/car_data.csv"
ds = pd.read_csv(csv_path)

@app.get("/options")
def get_options():
    return {
        "Year": sorted(ds["Year"].unique().tolist(), reverse=True),
        "Fuel_Type": [
            {"label": "Petrol", "value": 0},
            {"label": "Diesel", "value": 1},
            {"label": "CNG", "value": 2}
        ],
        "Seller_Type": [
            {"label": "Dealer", "value": 0},
            {"label": "Individual", "value": 1}
        ],
        "Transmission": [
            {"label": "Automatic", "value": 0},
            {"label": "Manual", "value": 1}
        ],
        "Owner": sorted(ds["Owner"].unique().tolist(), reverse=True)
    }

class CarInput(BaseModel):
    Year: int
    Present_Price: float
    Kms_Driven: int
    Fuel_Type: int
    Seller_Type: int
    Transmission: int
    Owner: int

@app.post("/predict")
def predict_price(data: CarInput):
    input_data = pd.DataFrame([data.dict()])
    prediction = model.predict(input_data)[0]

    return {
        "predicted_price": round(prediction, 2)
    }