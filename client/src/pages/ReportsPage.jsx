// ============================================================
// pages/ReportsPage.jsx — Generate & export analytics reports
// ============================================================
import React, { useState } from 'react';
import { generateReport, getRecommendations } from '../services/api';

const ReportsPage = () => {
  const [report,  setReport]  = useState(null);
  const [recos,   setRecos]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const [reportRes, recosRes] = await Promise.all([
        generateReport(),
        getRecommendations(),
      ]);
      setReport(reportRes.data);
      setRecos(recosRes.data);
    } catch (err) {
      setError('Could not fetch report. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  // Download the report as a JSON file
  const handleExport = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify({ report, recommendations: recos }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href     = url;
    a.download = `trendai-report-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Analytics Reports</h1>
        <p className="text-sm text-gray-500 mt-0.5">Generate and export a full analytics summary</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-4 py-2 bg-brand-500 text-white text-sm rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-60"
        >
          {loading ? 'Generating...' : '📊 Generate Report'}
        </button>
        {report && (
          <button
            onClick={handleExport}
            className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            ⬇️ Export as JSON
          </button>
        )}
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {/* Report display */}
      {report && (
        <div className="space-y-5">

          {/* Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Report Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 text-xs">Generated at</p>
                <p className="font-medium mt-0.5">{new Date(report.generatedAt).toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 text-xs">Total trends tracked</p>
                <p className="font-medium mt-0.5">{report.totalTrends}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 text-xs">Predictions generated</p>
                <p className="font-medium mt-0.5">{report.predictions?.length || 0}</p>
              </div>
            </div>
          </div>

          {/* Top hashtags */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Top Hashtags</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 text-xs border-b border-gray-100">
                  <th className="pb-2">Hashtag</th>
                  <th className="pb-2">Platform</th>
                  <th className="pb-2 text-right">Frequency</th>
                </tr>
              </thead>
              <tbody>
                {report.topHashtags?.map((h, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="py-2 text-brand-500 font-medium">{h.hashtag}</td>
                    <td className="py-2 text-gray-500 capitalize">{h.platform}</td>
                    <td className="py-2 text-right text-gray-700">{(h.frequency / 1000).toFixed(1)}K</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sentiment summary */}
          {report.sentiments?.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Sentiment Summary</h2>
              <div className="space-y-2">
                {report.sentiments.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="text-brand-500 font-medium w-36 truncate">{s.hashtag}</span>
                    <span className="text-green-600">{s.positive}% pos</span>
                    <span className="text-gray-400">{s.neutral}% neu</span>
                    <span className="text-red-500">{s.negative}% neg</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {recos && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Recommendations</h2>
              <p className="text-xs text-gray-500 mb-2">Best hashtags: {recos.hashtags?.join(', ')}</p>
              <p className="text-xs text-gray-500 mb-2">Best post time: {recos.bestPostTime}</p>
              <div className="space-y-1">
                {recos.contentIdeas?.map((idea, i) => (
                  <p key={i} className="text-xs text-gray-600">• {idea}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PDF note */}
      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h3 className="text-sm font-medium text-amber-800 mb-1">📄 PDF Export</h3>
        <p className="text-xs text-amber-700 leading-relaxed">
          To export as PDF: Generate the report → open browser print dialog (Ctrl+P / Cmd+P)
          → set destination to "Save as PDF". For programmatic PDF, install{' '}
          <code className="bg-amber-100 px-1 rounded">jspdf</code> and{' '}
          <code className="bg-amber-100 px-1 rounded">html2canvas</code> in the client.
        </p>
      </div>
    </div>
  );
};

export default ReportsPage;
