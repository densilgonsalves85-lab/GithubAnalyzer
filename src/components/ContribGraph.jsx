import React, { useState } from 'react';
import { Calendar, Info } from 'lucide-react';

const ContribGraph = ({ contribs, onSaveToken }) => {
  const [tokenInput, setTokenInput] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    if (tokenInput.trim()) {
      onSaveToken(tokenInput.trim());
      setTokenInput('');
    }
  };

  const getColor = (count) => {
    if (count === 0) return 'bg-[#161b22] border-[#30363d] border';
    if (count <= 3) return 'bg-[#0e4429]';
    if (count <= 6) return 'bg-[#006d32]';
    if (count <= 9) return 'bg-[#26a641]';
    return 'bg-[#39d353]';
  };

  if (!contribs) {
    return (
      <div className="bg-github-card border border-github-border rounded-xl p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-github-dark/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-6 text-center transition-all">
          <Calendar size={48} className="text-github-muted mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-white mb-2">Contribution Graph Locked</h3>
          <p className="text-github-muted max-w-md mb-6 text-sm">
            Exact daily contribution data (green squares) requires a Personal Access Token due to GitHub GraphQL API requirements.
          </p>
          
          <form onSubmit={handleSave} className="flex flex-col sm:flex-row gap-3 w-full max-w-md relative z-20">
            <input 
              type="password" 
              placeholder="ghp_xxxxxxxxxxxx..."
              value={tokenInput}
              onChange={e => setTokenInput(e.target.value)}
              className="flex-1 bg-github-dark border border-github-border rounded-lg px-4 py-2.5 text-sm text-github-text focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 shadow-inner"
            />
            <button 
              type="submit"
              className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-md active:scale-95"
            >
              Unlock
            </button>
          </form>
          <div className="flex items-center text-xs text-gray-500 mt-4 bg-black/20 px-3 py-1.5 rounded-full">
            <Info size={12} className="mr-1.5" />
            Stored safely in your browser memory. Never sent anywhere else.
          </div>
        </div>

        {/* Dummy placeholder grid */}
        <div className="opacity-20 select-none grayscale flex flex-wrap gap-1 p-2">
          {Array.from({ length: 300 }).map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${Math.random() > 0.7 ? 'bg-primary-600' : 'bg-[#161b22] border-[#30363d] border'}`}/>
          ))}
        </div>
      </div>
    );
  }

  // Render actual graph
  const weeks = contribs.weeks || [];
  
  return (
    <div className="bg-github-card border border-github-border rounded-xl p-6 overflow-x-auto hide-scrollbar">
      <div className="flex items-center justify-between mb-6 sticky left-0">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <span className="w-1.5 h-6 bg-primary-500 rounded-full mr-3"></span>
          Contributions <span className="text-sm font-normal text-github-muted ml-3">({contribs.totalContributions.toLocaleString()} in the last year)</span>
        </h3>
      </div>
      
      <div className="flex gap-1 min-w-max">
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-1">
            {week.contributionDays.map((day, dIdx) => (
              <div 
                key={dIdx}
                title={`${day.contributionCount} contributions on ${day.date}`}
                className={`w-3.5 h-3.5 rounded-[2px] ${getColor(day.contributionCount)} hover:border-white transition-colors cursor-crosshair`}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-end mt-4 text-xs text-github-muted sticky left-0 space-x-2">
        <span>Less</span>
        <div className="w-3 h-3 rounded-[2px] bg-[#161b22] border border-[#30363d]"></div>
        <div className="w-3 h-3 rounded-[2px] bg-[#0e4429]"></div>
        <div className="w-3 h-3 rounded-[2px] bg-[#006d32]"></div>
        <div className="w-3 h-3 rounded-[2px] bg-[#26a641]"></div>
        <div className="w-3 h-3 rounded-[2px] bg-[#39d353]"></div>
        <span>More</span>
      </div>
    </div>
  );
};

export default ContribGraph;
