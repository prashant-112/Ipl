'use client';

import { Match } from '@/types/ipl';

interface LiveMatchCardProps {
  match: Match;
}

export default function LiveMatchCard({ match }: LiveMatchCardProps) {
  return (
    <div className="card bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200">
      {/* Live Indicator */}
      <div className="flex items-center justify-between mb-4">
        <div className="live-indicator">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse mr-2"></div>
          LIVE
        </div>
        <div className="text-sm text-gray-600">
          Match {match.matchNumber} • {match.title}
        </div>
      </div>

      {/* Teams and Score */}
      <div className="space-y-4">
        {/* Team 1 */}
        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: match.team1.color || '#333' }}
            >
              {match.team1.shortName.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{match.team1.name}</h3>
              <p className="text-sm text-gray-600">{match.team1.shortName}</p>
            </div>
          </div>
          
          {match.liveData && (
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {match.liveData.battingTeam.id === match.team1.id ? match.liveData.score : '---'}
              </div>
              {match.liveData.battingTeam.id === match.team1.id && (
                <div className="text-sm text-gray-600">
                  {match.liveData.overs} overs
                </div>
              )}
            </div>
          )}
        </div>

        {/* VS Indicator */}
        <div className="text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
            VS
          </span>
        </div>

        {/* Team 2 */}
        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: match.team2.color || '#333' }}
            >
              {match.team2.shortName.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{match.team2.name}</h3>
              <p className="text-sm text-gray-600">{match.team2.shortName}</p>
            </div>
          </div>
          
          {match.liveData && (
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {match.liveData.battingTeam.id === match.team2.id ? match.liveData.score : '---'}
              </div>
              {match.liveData.battingTeam.id === match.team2.id && (
                <div className="text-sm text-gray-600">
                  {match.liveData.overs} overs
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live Details */}
      {match.liveData && (
        <div className="mt-6 p-4 bg-white rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Current Batting Info */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Current Batting</h4>
              <div className="space-y-2">
                {match.liveData.currentBatsmen.map((batsman, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className={`${batsman.isOnStrike ? 'font-semibold' : ''}`}>
                      {batsman.name} {batsman.isOnStrike && '*'}
                    </span>
                    <span>{batsman.runs} ({batsman.balls})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Bowling Info */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Current Bowling</h4>
              <div className="text-sm">
                <div className="flex justify-between">
                  <span>{match.liveData.currentBowler.name}</span>
                  <span>{match.liveData.currentBowler.wickets}-{match.liveData.currentBowler.runs}</span>
                </div>
                <div className="text-gray-600 mt-1">
                  {match.liveData.currentBowler.overs} overs • Econ: {match.liveData.currentBowler.economy}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Overs */}
          {match.liveData.recentOvers.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="font-medium text-gray-900 mb-2">Recent Overs</h4>
              <div className="flex space-x-2 overflow-x-auto">
                {match.liveData.recentOvers.slice(-6).map((over, index) => (
                  <div key={index} className="flex-shrink-0 px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                    {over}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Venue and Time */}
      <div className="mt-4 pt-4 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-600">
          📍 {match.venue}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {new Date(match.date + 'T' + match.time).toLocaleString()}
        </p>
      </div>
    </div>
  );
}