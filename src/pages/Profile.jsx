import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGitHubData } from '../hooks/useGitHubData';
import { ArrowLeft, Users, BookOpen, Star, GitCommit, RefreshCw, AlertTriangle, GitFork } from 'lucide-react';
import { formatNumber, formatDate } from '../utils/formatters';

import SearchBar from '../components/SearchBar';
import StatCard from '../components/StatCard';
import LanguageBar from '../components/LanguageBar';
import ActivityChart from '../components/ActivityChart';
import RepoCard from '../components/RepoCard';
import ContribGraph from '../components/ContribGraph';
import ProfileSkeleton from '../components/ProfileSkeleton';
import RateLimitBadge from '../components/RateLimitBadge';

const Profile = () => {
  const { username } = useParams();
  const { data, loading, error, fetchData } = useGitHubData();
  const [tokenInput, setTokenInput] = useState('');
  const [tokenUpdated, setTokenUpdated] = useState(0);

  useEffect(() => {
    fetchData(username);
  }, [username, fetchData, tokenUpdated]);

  const handleSaveToken = (token) => {
    sessionStorage.setItem('gh_token', token);
    setTokenUpdated(prev => prev + 1); // Trigger refetch
  };

  const clearCache = () => {
    sessionStorage.removeItem(`gh_cache_${username}`);
    fetchData(username, true);
  };

  if (loading && !data) {
    return <ProfileSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen p-6 flex flex-col items-center justify-center max-w-md mx-auto text-center">
        <div className="bg-red-500/10 p-6 rounded-full mb-6 border border-red-500/20">
          <AlertTriangle size={48} className="text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">Analysis Failed</h2>
        <p className="text-github-muted mb-8 max-w-lg">{error}</p>
        
        {error.includes('rate limit') && (
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSaveToken(tokenInput); }} 
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md mb-8"
          >
            <input 
              type="password" 
              placeholder="Personal Access Token (ghp_...)"
              value={tokenInput}
              onChange={e => setTokenInput(e.target.value)}
              className="flex-1 bg-github-dark border border-github-border rounded-lg px-4 py-3 text-sm text-github-text focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 shadow-inner"
            />
            <button 
              type="submit"
              className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors shadow-md active:scale-95 whitespace-nowrap"
            >
              Save Token
            </button>
          </form>
        )}

        <Link to="/" className="px-6 py-3 bg-github-card hover:bg-github-border border border-github-border text-white font-medium rounded-lg transition-colors">
          Return Home
        </Link>
      </div>
    );
  }

  if (!data) return null;

  const { user, repos, languages, events, contribs } = data;

  // Aggregate stats
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
  
  // Estimate total commits from events (rough approximation)
  const pushEvents = events.filter(e => e.type === 'PushEvent');
  const estimatedCommits = pushEvents.reduce((sum, e) => sum + (e.payload.commits?.length || 1), 0);

  // Top 6 most starred repos
  const topRepos = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);

  return (
    <div className="min-h-screen bg-github-dark pb-16">
      {/* Header Bar */}
      <div className="sticky top-0 z-50 bg-github-darker/80 backdrop-blur-xl border-b border-github-border mb-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center text-github-muted hover:text-white transition-colors group">
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Search</span>
          </Link>
          <div className="w-full max-w-md mx-4 hidden md:block">
            <div className="scale-90 transform origin-right">
              <SearchBar initialValue={username} />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <RateLimitBadge className="hidden md:flex" />
            <button 
              onClick={clearCache}
              className="flex items-center text-xs font-medium text-github-muted hover:text-primary-500 transition-colors bg-github-card px-3 py-1.5 rounded-md border border-github-border"
            >
              <RefreshCw size={14} className={`mr-1.5 ${loading ? 'animate-spin text-primary-500' : ''}`} />
              <span className="hidden sm:inline">Refresh Data</span>
              <span className="sm:hidden">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* User Profile Summary */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 bg-gradient-to-br from-github-card to-github-darker p-8 border border-github-border rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <img 
            src={user.avatar_url} 
            alt={user.name || user.login} 
            className="w-32 h-32 rounded-full border-4 border-github-darker shadow-2xl z-10 hover:scale-105 transition-transform duration-300"
          />
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              {user.name || user.login}
            </h1>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="text-primary-500 font-medium hover:underline text-lg mb-4 inline-block">
              @{user.login}
            </a>
            <p className="text-github-text mb-6 max-w-2xl leading-relaxed">
              {user.bio || 'No bio provided.'}
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 text-sm font-medium text-github-muted">
              <div className="flex items-center bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                <Users size={16} className="mr-2 text-primary-500" />
                <span className="text-white mr-1">{formatNumber(user.followers)}</span> followers
              </div>
              <div className="flex items-center bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                <Users size={16} className="mr-2 text-purple-500" />
                <span className="text-white mr-1">{formatNumber(user.following)}</span> following
              </div>
              <div className="flex items-center bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                <BookOpen size={16} className="mr-2 text-yellow-500" />
                <span className="text-white mr-1">{user.public_repos}</span> public repos
              </div>
            </div>
          </div>
        </div>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 mt-12 relative z-10">
          <StatCard icon={Star} label="Total Earned Stars" value={formatNumber(totalStars)} accentColor="text-yellow-500 group-hover:bg-yellow-500/20" />
          <StatCard icon={GitFork} label="Total Repository Forks" value={formatNumber(totalForks)} accentColor="text-purple-500 group-hover:bg-purple-500/20" />
          <StatCard icon={BookOpen} label="Total Public Repos" value={formatNumber(repos.length)} accentColor="text-blue-500 group-hover:bg-blue-500/20" />
          <StatCard icon={GitCommit} label="Recent Commits (est)" value={formatNumber(estimatedCommits)} accentColor="text-green-500 group-hover:bg-green-500/20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Top Repositories */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center border-b border-github-border pb-4">
              <span className="w-1.5 h-6 bg-primary-500 rounded-full mr-3"></span>
              Top Repositories by Star Rank
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {topRepos.map(repo => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
            {topRepos.length === 0 && (
              <div className="p-8 border border-github-border border-dashed rounded-xl text-center text-github-muted bg-github-card/30">
                No public repositories found.
              </div>
            )}
          </div>

          {/* Right Sidebar Charts */}
          <div className="space-y-8 flex flex-col">
            <LanguageBar languages={languages} />
            <ActivityChart events={events} />
          </div>
        </div>

        {/* Contribution Graph (Full Width) */}
        <div className="mb-8">
          <ContribGraph contribs={contribs} onSaveToken={handleSaveToken} />
        </div>
      </div>
    </div>
  );
};

export default Profile;
