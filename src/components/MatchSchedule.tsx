'use client';

import { useState } from 'react';
import { Match } from '@/types/ipl';

interface MatchScheduleProps {
  upcomingMatches: Match[];
  recentMatches: Match[];
}

export default function MatchSchedule({ upcomingMatches, recentMatches }: MatchScheduleProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'recent'>('upcoming');

  const currentMatches = activeTab === 'upcoming' ? upcomingMatches : recentMatches;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Match Schedule</h2>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'upcoming'
              ? 'bg-white text-ipl-blue shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Upcoming ({upcomingMatches.length})
        </button>
        <button
          onClick={() => setActiveTab('recent')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'recent'
              ? 'bg-white text-ipl-blue shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Recent ({recentMatches.length})
        </button>
      </div>

      {/* Matches List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {currentMatches.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">
              {activeTab === 'upcoming' ? 'No upcoming matches' : 'No recent matches'}
            </p>
          </div>
        ) : (
          currentMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        )}
      </div>

      {/* Show More Button */}
      {currentMatches.length > 5 && (
        <div className="mt-4 pt-4 border-t border-gray-200 text-center">
          <button className="text-sm text-ipl-blue hover:text-blue-700 font-medium">
            View all {activeTab} matches →
          </button>
        </div>
      )}
    </div>
  );
}

// Individual Match Card Component
function MatchCard({ match }: { match: Match }) {
  const isUpcoming = match.status === 'upcoming';
  const isLive = match.status === 'live';
  const isCompleted = match.status === 'completed';

  return (
    <div className={`p-4 rounded-lg border transition-all hover:shadow-md ${
      isLive ? 'bg-red-50 border-red-200' : 
      isCompleted ? 'bg-gray-50 border-gray-200' : 
      'bg-blue-50 border-blue-200'
    }`}>
      {/* Match Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-gray-600">
            Match {match.matchNumber}
          </span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs font-medium text-gray-600">
            {match.title}
          </span>
        </div>
        
        {/* Status Badge */}
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
          isLive ? 'bg-red-100 text-red-800' :
          isCompleted ? 'bg-gray-100 text-gray-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {isLive && (
            <div className="flex items-center">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse mr-1"></div>
              LIVE
            </div>
          )}
          {isCompleted && 'COMPLETED'}
          {isUpcoming && 'UPCOMING'}
        </div>
      </div>

      {/* Teams */}
      <div className="space-y-2">
        {/* Team 1 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
              style={{ backgroundColor: match.team1.color || '#333' }}
            >
              {match.team1.shortName.charAt(0)}
            </div>
            <span className="text-sm font-medium text-gray-900">
              {match.team1.shortName}
            </span>
          </div>
          
          {isCompleted && match.winner?.id === match.team1.id && (
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium text-green-600">Won</span>
            </div>
          )}
        </div>

        {/* VS */}
        <div className="text-center">
          <span className="text-xs text-gray-400 font-medium">vs</span>
        </div>

        {/* Team 2 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
              style={{ backgroundColor: match.team2.color || '#333' }}
            >
              {match.team2.shortName.charAt(0)}
            </div>
            <span className="text-sm font-medium text-gray-900">
              {match.team2.shortName}
            </span>
          </div>
          
          {isCompleted && match.winner?.id === match.team2.id && (
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium text-green-600">Won</span>
            </div>
          )}
        </div>
      </div>

      {/* Match Result for Completed Matches */}
      {isCompleted && match.result && (
        <div className="mt-3 p-2 bg-white rounded border">
          <p className="text-xs text-gray-700 font-medium">{match.result}</p>
        </div>
      )}

      {/* Match Details */}
      <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
        <div className="flex items-center text-xs text-gray-600">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{match.venue}</span>
        </div>
        
        <div className="flex items-center text-xs text-gray-600">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>
            {new Date(match.date + 'T' + match.time).toLocaleDateString()} at{' '}
            {new Date(match.date + 'T' + match.time).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
        </div>
      </div>
    </div>
  );
}