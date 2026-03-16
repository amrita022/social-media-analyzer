// ============================================================
// components/MetricCard.jsx — Reusable stat card
// ============================================================
import React from 'react';

const MetricCard = ({ label, value, change, changeType = 'up' }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      {change && (
        <p className={`text-xs mt-1 font-medium ${changeType === 'up' ? 'text-brand-500' : 'text-red-500'}`}>
          {changeType === 'up' ? '↑' : '↓'} {change}
        </p>
      )}
    </div>
  );
};

export default MetricCard;
