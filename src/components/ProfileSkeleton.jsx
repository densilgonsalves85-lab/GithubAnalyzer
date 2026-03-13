import React from 'react';

const SkeletonBase = ({ className }) => (
  <div className={`bg-github-card/50 animate-pulse rounded-xl ${className}`}></div>
);

const ProfileSkeleton = () => {
  return (
    <div className="min-h-screen bg-github-dark pb-16">
      {/* Header Skeleton */}
      <div className="sticky top-0 z-50 bg-github-darker/80 border-b border-github-border mb-8 shadow-sm h-[73px]"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Profile Header Skeleton */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 bg-github-card/20 p-8 border border-github-border rounded-2xl">
          <SkeletonBase className="w-32 h-32 rounded-full" />
          <div className="flex-1 w-full space-y-4 pt-2 flex flex-col items-center md:items-start">
            <SkeletonBase className="h-10 w-64" />
            <SkeletonBase className="h-6 w-40" />
            <SkeletonBase className="h-16 w-full max-w-2xl" />
            <div className="flex gap-4">
              <SkeletonBase className="h-8 w-32 rounded-full" />
              <SkeletonBase className="h-8 w-32 rounded-full" />
              <SkeletonBase className="h-8 w-32 rounded-full" />
            </div>
          </div>
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-github-card/30 border border-github-border rounded-xl p-6">
              <div className="flex space-x-3 mb-4">
                <SkeletonBase className="w-10 h-10 rounded-lg" />
                <SkeletonBase className="h-6 w-24 my-auto" />
              </div>
              <SkeletonBase className="h-10 w-20 mt-4" />
            </div>
          ))}
        </div>

        {/* Top Repos and Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <SkeletonBase className="h-8 w-64 mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonBase key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          </div>
          <div className="space-y-8 flex flex-col">
            <SkeletonBase className="h-64 rounded-xl" />
            <SkeletonBase className="h-64 rounded-xl" />
          </div>
        </div>
        
        {/* Contrib Graph Skeleton */}
        <div className="mb-8">
          <SkeletonBase className="h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default ProfileSkeleton;
