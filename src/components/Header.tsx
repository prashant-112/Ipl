'use client';

import { useState } from 'react';

interface HeaderProps {
  onRefresh: () => void;
  lastUpdated: string;
}

export default function Header({ onRefresh, lastUpdated }: HeaderProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setTimeout(() => setIsRefreshing(false), 1000);
    }
  };

  return (
    <header className="bg-gradient-ipl text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-ipl-blue">🏏</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold">IPL T20 Dashboard</h1>
              <p className="text-sm text-blue-100 hidden sm:block">Live scores, points table & schedule</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Last Updated */}
            {lastUpdated && (
              <div className="hidden md:block text-right">
                <p className="text-xs text-blue-100">Last updated</p>
                <p className="text-sm font-medium">
                  {new Date(lastUpdated).toLocaleTimeString()}
                </p>
              </div>
            )}

            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Refresh data"
            >
              <svg
                className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span className="hidden sm:inline text-sm font-medium">
                {isRefreshing ? 'Updating...' : 'Refresh'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Last Updated */}
        {lastUpdated && (
          <div className="md:hidden mt-2 text-center">
            <p className="text-xs text-blue-100">
              Last updated: {new Date(lastUpdated).toLocaleTimeString()}
            </p>
          </div>
        )}
      </div>

      {/* Live Indicator */}
      <div className="bg-green-500 text-white text-center py-1">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="text-xs font-medium">LIVE DATA</span>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </header>
  );
}