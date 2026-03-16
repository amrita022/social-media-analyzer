# ============================================================
# ai-service/main.py — FastAPI microservice entry point
# Run with: uvicorn main:app --reload --port 8000
# ============================================================
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from prediction_model import predict_trends
from sentiment_analyzer import analyze_sentiment

app = FastAPI(title="TrendAI Microservice", version="1.0.0")

# Allow requests from Express backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Request models ----------
class KeywordData(BaseModel):
    hashtag: str
    data: List[float]  # historical frequency values

class PredictRequest(BaseModel):
    keywords: List[KeywordData]

class SentimentRequest(BaseModel):
    hashtag: str
    text: str

# ---------- Routes ----------
@app.get("/")
def root():
    return {"status": "TrendAI service running"}

@app.post("/predict")
def predict(req: PredictRequest):
    """
    Accepts a list of hashtags with historical data,
    returns 7-day predictions for each.
    """
    results = []
    for kw in req.keywords:
        prediction = predict_trends(kw.data)
        results.append({
            "hashtag":    kw.hashtag,
            "predicted":  prediction,
            "confidence": 85,  # could be model score
        })
    return results

@app.post("/sentiment")
def sentiment(req: SentimentRequest):
    """
    Analyze sentiment of text related to a hashtag.
    Returns positive/neutral/negative percentages.
    """
    result = analyze_sentiment(req.text)
    result["hashtag"] = req.hashtag
    return result
