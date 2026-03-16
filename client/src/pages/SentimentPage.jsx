// ============================================================
// pages/SentimentPage.jsx — Sentiment analysis visualization
// ============================================================
import React, { useState } from 'react';
import { getSentiment } from '../services/api';
import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

const COLORS = ['#1D9E75', '#888780', '#D85A30'];

// Pre-loaded examples for demo
const DEMO = [
  { hashtag: '#AIRevolution',   positive: 68, neutral: 22, negative: 10 },
  { hashtag: '#ClimateAction',  positive: 45, neutral: 20, negative: 35 },
  { hashtag: '#TechTrends2025', positive: 74, neutral: 18, negative: 8  },
];

const SentimentPage = () => {
  const [hashtag,   setHashtag]   = useState('');
  const [result,    setResult]    = useState(null);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');

  const handleAnalyze = async () => {
    if (!hashtag.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await getSentiment(encodeURIComponent(hashtag.trim()));
      setResult(res.data);
    } catch {
      setError('Failed to fetch sentiment. Using demo data.');
      setResult(DEMO[0]);
    } finally {
      setLoading(false);
    }
  };

  const pieData = result
    ? [
        { name: 'Positive', value: result.positive },
        { name: 'Neutral',  value: result.neutral  },
        { name: 'Negative', value: result.negative  },
      ]
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Sentiment Analysis</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Powered by VADER + HuggingFace DistilBERT
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-7">
        <input
          type="text"
          value={hashtag}
          onChange={(e) => setHashtag(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
          placeholder="#AIRevolution"
          className="flex-1 max-w-sm border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="px-4 py-2 bg-brand-500 text-white text-sm rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-60"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {/* Result */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">

          {/* Donut chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-4">
              Sentiment for <span className="text-brand-500">{result.hashtag}</span>
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bars */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-5">Breakdown</h3>
            {[
              { label: 'Positive', value: result.positive,  color: '#1D9E75', bg: '#E1F5EE' },
              { label: 'Neutral',  value: result.neutral,   color: '#888780', bg: '#F1EFE8' },
              { label: 'Negative', value: result.negative,  color: '#D85A30', bg: '#FAECE7' },
            ].map((s) => (
              <div key={s.label} className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: s.color }} className="font-medium">{s.label}</span>
                  <span className="text-gray-500">{s.value}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full">
                  <div
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${s.value}%`, background: s.color }}
                  />
                </div>
              </div>
            ))}
            {result.compound !== undefined && (
              <p className="text-xs text-gray-400 mt-4">
                VADER compound score: <strong>{result.compound}</strong> · Model: {result.model || 'VADER'}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Demo examples */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-medium text-gray-700 mb-4">Example results</h3>
        <div className="space-y-4">
          {DEMO.map((d) => (
            <div key={d.hashtag}>
              <p className="text-xs text-gray-500 mb-2">{d.hashtag}</p>
              <div className="flex gap-2">
                {[
                  { label: 'Pos', value: d.positive, color: '#1D9E75' },
                  { label: 'Neu', value: d.neutral,  color: '#888780' },
                  { label: 'Neg', value: d.negative, color: '#D85A30' },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="flex-1 rounded-lg py-2 text-center"
                    style={{ background: `${b.color}18` }}
                  >
                    <p className="text-xs font-semibold" style={{ color: b.color }}>{b.value}%</p>
                    <p className="text-xs text-gray-400">{b.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SentimentPage;
