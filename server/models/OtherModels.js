// ============================================================
// models/PredictionResult.js — AI-predicted future trends
// ============================================================
const mongoose = require('mongoose');

const PredictionResultSchema = new mongoose.Schema(
  {
    hashtag:        { type: String, required: true },
    predictedReach: [Number],      // array of 7 daily predictions
    confidence:     { type: Number, min: 0, max: 100 },
    algorithm:      { type: String, default: 'RandomForest' },
    generatedAt:    { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// ============================================================
// models/SentimentAnalysis.js — Sentiment per hashtag
// ============================================================
const SentimentAnalysisSchema = new mongoose.Schema(
  {
    hashtag:  { type: String, required: true },
    positive: { type: Number, default: 0 },
    neutral:  { type: Number, default: 0 },
    negative: { type: Number, default: 0 },
    model:    { type: String, default: 'VADER' },
    analyzedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// ============================================================
// models/Recommendation.js — Content recommendations per user
// ============================================================
const RecommendationSchema = new mongoose.Schema(
  {
    userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    hashtags:     [String],
    bestPostTime: { type: String },  // e.g. "6:00 PM"
    contentIdeas: [String],
    platform:     { type: String, enum: ['twitter', 'youtube', 'reddit', 'all'] },
    generatedAt:  { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = {
  PredictionResult:   mongoose.model('PredictionResult', PredictionResultSchema),
  SentimentAnalysis:  mongoose.model('SentimentAnalysis', SentimentAnalysisSchema),
  Recommendation:     mongoose.model('Recommendation', RecommendationSchema),
};
