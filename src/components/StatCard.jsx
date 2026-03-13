import React from 'react';

const StatCard = ({ icon: Icon, label, value, accentColor = 'text-primary-500' }) => {
  return (
    <div className="bg-github-card border border-github-border rounded-xl p-6 flex flex-col hover:border-gray-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-center space-x-3 mb-4">
        <div className={`p-2 rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors ${accentColor}`}>
          <Icon size={24} />
        </div>
        <h3 className="text-github-muted font-medium text-sm uppercase tracking-wider">{label}</h3>
      </div>
      <div className="mt-auto">
        <span className="text-4xl font-bold text-white tracking-tight">{value}</span>
      </div>
    </div>
  );
};

export default StatCard;
