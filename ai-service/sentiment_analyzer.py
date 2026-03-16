# ============================================================
# ai-service/sentiment_analyzer.py — Sentiment Analysis
# Uses VADER for speed; optionally upgrades to HuggingFace
# ============================================================
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Initialize VADER once at module level (fast, no reloading)
_vader = SentimentIntensityAnalyzer()


def analyze_sentiment(text: str) -> dict:
    """
    Analyzes sentiment of a given text string.

    Returns:
        dict with keys: positive, neutral, negative (as percentages 0-100)
    """
    scores = _vader.polarity_scores(text)

    # VADER returns compound + individual ratios (pos/neu/neg summing to 1.0)
    positive = round(scores["pos"] * 100)
    neutral  = round(scores["neu"] * 100)
    negative = round(scores["neg"] * 100)

    # Make sure they sum to exactly 100
    total = positive + neutral + negative
    if total != 100 and total > 0:
        neutral += (100 - total)

    return {
        "positive": positive,
        "neutral":  neutral,
        "negative": negative,
        "compound": round(scores["compound"], 4),
        "model":    "VADER",
    }


# ---- Optional: HuggingFace DistilBERT (more accurate, slower) ----
# Uncomment to use transformer-based model instead of VADER
#
# from transformers import pipeline
# _hf_model = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
#
# def analyze_sentiment_hf(text: str) -> dict:
#     result = _hf_model(text[:512])[0]  # truncate to 512 tokens
#     label = result["label"]
#     score = result["score"]
#     return {
#         "positive": round(score * 100) if label == "POSITIVE" else round((1 - score) * 100),
#         "negative": round(score * 100) if label == "NEGATIVE" else round((1 - score) * 100),
#         "neutral":  20,
#         "model": "DistilBERT",
#     }


# ---- Quick test ----
if __name__ == "__main__":
    print(analyze_sentiment("I love this amazing AI trend analyzer!"))
    print(analyze_sentiment("This platform is terrible and broken"))
    print(analyze_sentiment("The analysis shows some data"))
