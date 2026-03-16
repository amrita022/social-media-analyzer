// ============================================================
// pages/LandingPage.jsx — Public marketing landing page
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const features = [
  {
    icon: '📡',
    title: 'Real-Time Scraping',
    desc: 'Live data from Twitter/X, YouTube & Reddit via snscrape and Puppeteer. Updated every hour.',
  },
  {
    icon: '🤖',
    title: 'AI Trend Prediction',
    desc: 'Random Forest + Time Series forecasting predicts viral topics up to 7 days in advance.',
  },
  {
    icon: '💬',
    title: 'Sentiment Analysis',
    desc: 'VADER & HuggingFace DistilBERT classify posts as positive, neutral, or negative.',
  },
  {
    icon: '🎯',
    title: 'Smart Recommendations',
    desc: 'Get the best hashtags, optimal post times, and AI-generated content ideas.',
  },
  {
    icon: '📊',
    title: 'Interactive Charts',
    desc: 'Beautiful Recharts visualizations for trends, engagement, and sentiment over time.',
  },
  {
    icon: '📄',
    title: 'Export Reports',
    desc: 'Generate and download analytics reports as JSON or PDF for your submissions.',
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white">

      {/* ---- Hero ---- */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-700 rounded-full text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
          AI-Powered Social Media Analytics
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
          Predict what's trending<br />
          <span className="text-brand-500">before it goes viral</span>
        </h1>

        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          Real-time social media analytics powered by machine learning.
          Track hashtags, analyze sentiment, and get AI-driven content
          recommendations — all in one platform.
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => navigate(user ? '/dashboard' : '/register')}
            className="px-6 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
          >
            Start Analyzing Trends →
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Login
          </button>
        </div>
      </section>

      {/* ---- Stats bar ---- */}
      <section className="bg-gray-50 border-y border-gray-200 py-8">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { num: '94.7K', label: 'Posts analyzed daily' },
            { num: '87%',   label: 'Prediction accuracy' },
            { num: '3',     label: 'Platforms monitored' },
            { num: '7 days', label: 'Trend forecast window' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-brand-500">{s.num}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
          Everything you need to win social media
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-brand-500 transition-colors">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="bg-brand-500 py-14 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">
          Ready to analyze your next trend?
        </h2>
        <p className="text-brand-50 mb-6 text-sm">
          Free to use for your Social Media Analytics Lab submission.
        </p>
        <button
          onClick={() => navigate('/register')}
          className="px-6 py-3 bg-white text-brand-700 rounded-lg font-medium hover:bg-brand-50 transition-colors"
        >
          Create your free account
        </button>
      </section>

      {/* ---- Footer ---- */}
      <footer className="py-6 text-center text-xs text-gray-400 border-t border-gray-100">
        TrendAI — Social Media Analytics Lab Project · Built with MERN + Python AI
      </footer>
    </div>
  );
};

export default LandingPage;
