const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  getTrends, getTrendHistory, getStats,
  scrapeTrends, getPredictions,
  getSentiment, getRecommendations,
} = require('../controllers/trendController');

router.get('/', protect, getTrends);
router.get('/history', protect, getTrendHistory);
router.get('/stats', protect, getStats);
router.post('/scrape', protect, scrapeTrends);
router.get('/predict', protect, getPredictions);
router.get('/sentiment/:hashtag', protect, getSentiment);
router.get('/recommendations', protect, getRecommendations);

module.exports = router;
