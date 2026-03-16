// ============================================================
// controllers/reportController.js — Analytics report generation
// ============================================================
const TrendData = require('../models/TrendData');
const { PredictionResult, SentimentAnalysis } = require('../models/OtherModels');

// ---- GET /api/reports/generate ---- Generate a summary report
exports.generateReport = async (req, res) => {
  try {
    const trends     = await TrendData.find().sort({ frequency: -1 }).limit(10);
    const predictions = await PredictionResult.find().limit(5);
    const sentiments  = await SentimentAnalysis.find().limit(5);

    const report = {
      generatedAt:  new Date().toISOString(),
      totalTrends:  trends.length,
      topHashtags:  trends.map((t) => ({ hashtag: t.hashtag, frequency: t.frequency, platform: t.platform })),
      predictions:  predictions.map((p) => ({ hashtag: p.hashtag, confidence: p.confidence })),
      sentiments:   sentiments.map((s) => ({ hashtag: s.hashtag, positive: s.positive, neutral: s.neutral, negative: s.negative })),
    };

    res.json(report);
  } catch (err) {
    res.status(500).json({ message: 'Report generation failed', error: err.message });
  }
};
