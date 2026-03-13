import React from 'react';
import SearchBar from '../components/SearchBar';
import { Github, Code2, Activity, Zap } from 'lucide-react';
import RateLimitBadge from '../components/RateLimitBadge';

const Home = () => {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center z-10">
        <div className="mb-12 flex flex-col items-center">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl mb-6 shadow-2xl">
            <Github size={64} className="text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 text-center tracking-tight mb-4">
            GitHub Analytics
          </h1>
          <p className="text-xl text-github-muted text-center max-w-2xl font-light">
            Deep dive into repository code health, contribution timelines, and programming language analytics.
          </p>
        </div>

        <SearchBar />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-5xl">
          <div className="bg-github-card/50 border border-github-border rounded-xl p-6 backdrop-blur-sm">
            <Activity className="text-blue-500 mb-4" size={28} />
            <h3 className="text-lg font-semibold text-white mb-2">Health DevScore</h3>
            <p className="text-sm text-github-muted leading-relaxed">
              Proprietary 0-100 algorithm grading repos on commit velocity, issue response rates, and documentation completeness.
            </p>
          </div>
          <div className="bg-github-card/50 border border-github-border rounded-xl p-6 backdrop-blur-sm">
            <Code2 className="text-purple-500 mb-4" size={28} />
            <h3 className="text-lg font-semibold text-white mb-2">Language Insights</h3>
            <p className="text-sm text-github-muted leading-relaxed">
              Precise byte-level breakdown of all programming languages used across the user's entire public portfolio.
            </p>
          </div>
          <div className="bg-github-card/50 border border-github-border rounded-xl p-6 backdrop-blur-sm">
            <Zap className="text-yellow-500 mb-4" size={28} />
            <h3 className="text-lg font-semibold text-white mb-2">Activity Forensics</h3>
            <p className="text-sm text-github-muted leading-relaxed">
              Granular contribution tracking with historical commit heatmaps and 12-month push frequency charts.
            </p>
          </div>
        </div>
      </div>

      <RateLimitBadge className="absolute top-6 right-6" />
    </div>
  );
};

export default Home;
