from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from predict import load_artifact, predict_result

app = FastAPI(title="Student Performance Prediction API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionRequest(BaseModel):
    study_hours: int = Field(..., ge=0, le=15)
    attendance: int = Field(..., ge=0, le=100)
    assignments: int = Field(..., ge=0, le=10)
    previous_marks: int = Field(..., ge=0, le=100)
    class_participation: str = Field(..., min_length=1)


class PredictionResponse(BaseModel):
    prediction: str
    confidence: str


artifact = load_artifact()


@app.get("/")
def root():
    return {"message": "Student Performance Prediction API is running."}


@app.get("/model-info")
def model_info():
    return {
        "model_name": artifact["model_name"],
        "accuracy": artifact["metrics"]["accuracy"],
        "features_used": artifact["features"],
    }


@app.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest):
    try:
        prediction, confidence = predict_result(payload.dict(), artifact)
        return {"prediction": prediction, "confidence": confidence}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Prediction failed") from exc
