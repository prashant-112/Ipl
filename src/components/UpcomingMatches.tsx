'use client';

import { Match } from '@/types/ipl';

interface UpcomingMatchesProps {
  matches: Match[];
}

export default function UpcomingMatches({ matches }: UpcomingMatchesProps) {
  if (!matches.length) {
    return (
      <div className="card text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Upcoming Matches</h3>
        <p className="text-gray-500">Check back later for the next match schedule.</p>
      </div>
    );
  }

  const nextMatch = matches[0];
  const otherMatches = matches.slice(1, 4); // Show up to 3 additional matches

  return (
    <div className="space-y-6">
      {/* Next Match - Featured */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            NEXT MATCH
          </div>
          <div className="text-sm text-gray-600">
            Match {nextMatch.matchNumber} • {nextMatch.title}
          </div>
        </div>

        {/* Teams */}
        <div className="space-y-4">
          {/* Team 1 */}
          <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: nextMatch.team1.color || '#333' }}
              >
                {nextMatch.team1.shortName.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{nextMatch.team1.name}</h3>
                <p className="text-sm text-gray-600">{nextMatch.team1.shortName}</p>
              </div>
            </div>
          </div>

          {/* VS Indicator with Countdown */}
          <div className="text-center py-2">
            <div className="inline-flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                VS
              </span>
            </div>
            <div className="mt-2">
              <CountdownTimer matchDate={nextMatch.date} matchTime={nextMatch.time} />
            </div>
          </div>

          {/* Team 2 */}
          <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: nextMatch.team2.color || '#333' }}
              >
                {nextMatch.team2.shortName.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{nextMatch.team2.name}</h3>
                <p className="text-sm text-gray-600">{nextMatch.team2.shortName}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Match Details */}
        <div className="mt-6 p-4 bg-white rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">📍 Venue:</span>
              <span className="ml-2 font-medium">{nextMatch.venue}</span>
            </div>
            <div>
              <span className="text-gray-600">📅 Date & Time:</span>
              <span className="ml-2 font-medium">
                {new Date(nextMatch.date + 'T' + nextMatch.time).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Other Upcoming Matches */}
      {otherMatches.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Upcoming Matches</h3>
          <div className="space-y-3">
            {otherMatches.map((match) => (
              <div key={match.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: match.team1.color || '#333' }}
                    >
                      {match.team1.shortName.charAt(0)}
                    </div>
                    <span className="text-sm text-gray-600">vs</span>
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: match.team2.color || '#333' }}
                    >
                      {match.team2.shortName.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {match.team1.shortName} vs {match.team2.shortName}
                    </p>
                    <p className="text-xs text-gray-500">{match.title}</p>
                  </div>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium text-gray-900">
                    {new Date(match.date + 'T' + match.time).toLocaleDateString()}
                  </p>
                  <p className="text-gray-500">
                    {new Date(match.date + 'T' + match.time).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Countdown Timer Component
function CountdownTimer({ matchDate, matchTime }: { matchDate: string; matchTime: string }) {
  const matchDateTime = new Date(matchDate + 'T' + matchTime);
  const now = new Date();
  const timeDiff = matchDateTime.getTime() - now.getTime();

  if (timeDiff <= 0) {
    return (
      <div className="text-sm font-medium text-green-600">
        Match has started!
      </div>
    );
  }

  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <div className="text-sm font-medium text-ipl-blue">
      {days > 0 && `${days}d `}
      {hours > 0 && `${hours}h `}
      {minutes}m to go
    </div>
  );
}