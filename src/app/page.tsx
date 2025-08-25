'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { DashboardData, ApiResponse } from '@/types/ipl';
import LiveMatchCard from '@/components/LiveMatchCard';
import UpcomingMatches from '@/components/UpcomingMatches';
import PointsTable from '@/components/PointsTable';
import MatchSchedule from '@/components/MatchSchedule';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorBoundary from '@/components/ErrorBoundary';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Home() {
  const [lastUpdated, setLastUpdated] = useState<string>('');
  
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<DashboardData>>(
    '/api/scrape',
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    }
  );

  useEffect(() => {
    if (data?.lastUpdated) {
      setLastUpdated(data.lastUpdated);
    }
  }, [data]);

  const handleRefresh = async () => {
    try {
      await fetch('/api/scrape', { method: 'POST' });
      mutate();
    } catch (error) {
      console.error('Failed to refresh data:', error);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onRefresh={handleRefresh} lastUpdated={lastUpdated} />
        <div className="container mx-auto px-4 py-8">
          <div className="card text-center">
            <div className="text-red-500 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Data</h2>
            <p className="text-gray-600 mb-4">Unable to fetch IPL data. Please try again.</p>
            <button
              onClick={handleRefresh}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onRefresh={handleRefresh} lastUpdated={lastUpdated} />
        <div className="container mx-auto px-4 py-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  const dashboardData = data.data;

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header onRefresh={handleRefresh} lastUpdated={lastUpdated} />
        
        <main className="container mx-auto px-4 py-6 space-y-6">
          {/* Live/Upcoming Match Section */}
          <section>
            {dashboardData?.liveMatch ? (
              <LiveMatchCard match={dashboardData.liveMatch} />
            ) : (
              <UpcomingMatches matches={dashboardData?.upcomingMatches || []} />
            )}
          </section>

          {/* Points Table and Schedule Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Points Table */}
            <div className="xl:col-span-2">
              <PointsTable 
                pointsTable={dashboardData?.pointsTable} 
                isLoading={isLoading}
              />
            </div>
            
            {/* Match Schedule */}
            <div className="xl:col-span-1">
              <MatchSchedule 
                upcomingMatches={dashboardData?.upcomingMatches || []}
                recentMatches={dashboardData?.recentMatches || []}
              />
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8 border-t border-gray-200 mt-12">
            <div className="text-sm text-gray-500">
              <p>IPL T20 Live Dashboard</p>
              <p className="mt-1">Data updates every 30 seconds</p>
              {lastUpdated && (
                <p className="mt-1">
                  Last updated: {new Date(lastUpdated).toLocaleString()}
                </p>
              )}
            </div>
          </footer>
        </main>
      </div>
    </ErrorBoundary>
  );
}