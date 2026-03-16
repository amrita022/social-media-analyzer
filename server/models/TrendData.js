// ============================================================
// models/TrendData.js — Stores scraped social media data
// ============================================================
const mongoose = require('mongoose');

const TrendDataSchema = new mongoose.Schema(
  {
    hashtag: { type: String, required: true, index: true },
    keyword:  { type: String },
    platform: {
      type: String,
      enum: ['twitter', 'youtube', 'reddit'],
      required: true,
    },
    frequency:  { type: Number, default: 0 }, // how many times mentioned
    likes:      { type: Number, default: 0 },
    comments:   { type: Number, default: 0 },
    shares:     { type: Number, default: 0 },
    engagement: { type: Number, default: 0 }, // computed: (likes+comments+shares)/reach
    timestamp:  { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TrendData', TrendDataSchema);
