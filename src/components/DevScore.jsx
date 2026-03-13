import React from 'react';
import { getScoreColor } from '../utils/healthScore';
import { Star, GitFork, ChevronRight, Activity, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const DevScore = ({ scoreData }) => {
  const { score, breakdown } = scoreData;
  const colorClass = getScoreColor(score);
  
  // Decide overall health text
  let healthText = 'Needs Work';
  if (score >= 80) healthText = 'Excellent';
  else if (score >= 60) healthText = 'Good';
  else if (score >= 40) healthText = 'Fair';

  return (
    <div className={`mt-4 rounded-lg border p-4 ${colorClass} transition-colors`}>
      <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
        <div className="flex items-center space-x-2">
          <Activity size={18} />
          <span className="font-semibold tracking-wide">DevScore Health</span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium opacity-80 uppercase tracking-widest">{healthText}</span>
          <span className="text-2xl font-bold bg-white/10 px-3 py-1 rounded-md">{score}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 text-xs gap-y-2 gap-x-4 opacity-90 mt-1">
        <div className="flex justify-between items-center group">
          <span>Readme</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.readme}/15</span>
        </div>
        <div className="flex justify-between items-center group">
          <span>Activity</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.activity}/20</span>
        </div>
        <div className="flex justify-between items-center group">
          <span>License</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.license}/10</span>
        </div>
        <div className="flex justify-between items-center group">
          <span>Issues Res</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.issues}/15</span>
        </div>
        <div className="flex justify-between items-center group">
          <span>Velocity</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.stars}/10</span>
        </div>
        <div className="flex justify-between items-center group">
          <span>Topics</span>
          <span className="font-semibold bg-black/20 px-1.5 rounded">{breakdown.topics}/10</span>
        </div>
      </div>
    </div>
  );
};

export default DevScore;
