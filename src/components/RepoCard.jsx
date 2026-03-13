import React from 'react';
import { Star, GitFork, ExternalLink, Code2 } from 'lucide-react';
import { calculateDevScore } from '../utils/healthScore';
import DevScore from './DevScore';
import { formatNumber, formatDate } from '../utils/formatters';

const languageColors = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600',
  PHP: '#4F5D95', Ruby: '#701516', Go: '#00ADD8', Rust: '#dea584',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', default: '#30363d'
};

const RepoCard = ({ repo }) => {
  const scoreData = calculateDevScore(repo);
  const langColor = languageColors[repo.language] || languageColors.default;

  return (
    <div className="bg-github-card border border-github-border rounded-xl p-5 hover:border-gray-500 hover:shadow-xl transition-all duration-300 flex flex-col h-full group relative overflow-hidden">
      {/* Top Banner decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex justify-between items-start mb-3">
        <a 
          href={repo.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary-500 font-semibold text-lg hover:underline truncate mr-2 flex items-center group-hover:text-primary-400 transition-colors cursor-pointer"
        >
          {repo.name}
          <ExternalLink size={14} className="ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </a>
      </div>
      
      <p className="text-github-muted text-sm mb-5 flex-grow line-clamp-2">
        {repo.description || 'No description provided.'}
      </p>
      
      <div className="flex flex-wrap items-center gap-4 text-xs text-github-muted mb-4">
        {repo.language && (
          <div className="flex items-center">
            <span 
              className="w-2.5 h-2.5 rounded-full mr-1.5 shadow-sm"
              style={{ backgroundColor: langColor }}
            ></span>
            <span className="font-medium text-gray-300">{repo.language}</span>
          </div>
        )}
        
        <div className="flex items-center hover:text-white transition-colors cursor-default" title="Stars">
          <Star size={14} className="mr-1 opacity-70" />
          {formatNumber(repo.stargazers_count)}
        </div>
        
        <div className="flex items-center hover:text-white transition-colors cursor-default" title="Forks">
          <GitFork size={14} className="mr-1 opacity-70" />
          {formatNumber(repo.forks_count)}
        </div>

        <div className="text-gray-500 ml-auto" title={new Date(repo.updated_at).toLocaleString()}>
          Updated {formatDate(repo.updated_at)}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-github-border border-dashed">
        <DevScore scoreData={scoreData} />
      </div>
    </div>
  );
};

export default RepoCard;
