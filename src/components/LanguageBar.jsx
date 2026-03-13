import React from 'react';
import { formatNumber } from '../utils/formatters';

// Map of common GitHub language colors
const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Vue: '#41b883',
  Shell: '#89e051',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  React: '#61dafb',
  default: '#8b949e'
};

const LanguageBar = ({ languages }) => {
  if (!languages || Object.keys(languages).length === 0) return null;

  // Calculate total bytes
  const totalBytes = Object.values(languages).reduce((a, b) => a + b, 0);
  
  // Sort and prep languages
  const sortedLangs = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: (bytes / totalBytes) * 100,
      color: languageColors[name] || languageColors.default
    }));
  
  // Group top 8, others into "Other"
  const topLangs = sortedLangs.slice(0, 8);
  const otherLangs = sortedLangs.slice(8);
  
  if (otherLangs.length > 0) {
    const otherBytes = otherLangs.reduce((sum, l) => sum + l.bytes, 0);
    topLangs.push({
      name: 'Other',
      bytes: otherBytes,
      percent: (otherBytes / totalBytes) * 100,
      color: languageColors.default
    });
  }

  return (
    <div className="bg-github-card border border-github-border rounded-xl p-6 mb-8">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
        <span className="w-1.5 h-6 bg-primary-500 rounded-full mr-3"></span>
        Top Languages
      </h3>
      
      {/* Stacked Bar */}
      <div className="h-4 w-full flex rounded-full overflow-hidden mb-6 bg-github-border">
        {topLangs.map((lang, idx) => (
          <div 
            key={idx}
            className="h-full transition-all duration-500 hover:opacity-80"
            style={{ 
              width: `${lang.percent}%`,
              backgroundColor: lang.color 
            }}
            title={`${lang.name}: ${lang.percent.toFixed(1)}%`}
          ></div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        {topLangs.map((lang, idx) => (
          <div key={idx} className="flex items-center text-sm">
            <span 
              className="w-3 h-3 rounded-full mr-2 shadow-sm"
              style={{ backgroundColor: lang.color }}
            ></span>
            <span className="text-github-text font-medium mr-1">{lang.name}</span>
            <span className="text-github-muted">{lang.percent.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguageBar;
