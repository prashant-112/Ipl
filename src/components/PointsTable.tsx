'use client';

import { PointsTable } from '@/types/ipl';

interface PointsTableProps {
  pointsTable?: PointsTable;
  isLoading?: boolean;
}

export default function PointsTableComponent({ pointsTable, isLoading }: PointsTableProps) {
  if (isLoading) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Points Table</h2>
          <div className="w-4 h-4 bg-gray-300 rounded animate-pulse"></div>
        </div>
        <div className="space-y-3">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4 p-3 bg-gray-100 rounded-lg animate-pulse">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="h-3 bg-gray-300 rounded w-1/4"></div>
              </div>
              <div className="w-16 h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!pointsTable?.entries.length) {
    return (
      <div className="card text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Points Table Data</h3>
        <p className="text-gray-500">Points table will be available once matches begin.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Points Table</h2>
        <div className="text-xs text-gray-500">
          Last updated: {pointsTable.lastUpdated && new Date(pointsTable.lastUpdated).toLocaleTimeString()}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 font-semibold text-gray-700">Pos</th>
              <th className="text-left py-3 px-2 font-semibold text-gray-700">Team</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">M</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">W</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">L</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">T</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">NR</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">Pts</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">NRR</th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">Form</th>
            </tr>
          </thead>
          <tbody>
            {pointsTable.entries.map((entry, index) => (
              <tr 
                key={entry.team.id} 
                className={`points-row ${getPositionStyles(entry.position)}`}
              >
                <td className="py-3 px-2">
                  <div className="flex items-center">
                    <span className="font-semibold">{entry.position}</span>
                    {getPositionIndicator(entry.position)}
                  </div>
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: entry.team.color || '#333' }}
                    >
                      {entry.team.shortName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{entry.team.shortName}</div>
                      <div className="text-xs text-gray-500 lg:hidden">{entry.team.name}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2 text-center">{entry.matchesPlayed}</td>
                <td className="py-3 px-2 text-center font-medium text-green-600">{entry.won}</td>
                <td className="py-3 px-2 text-center font-medium text-red-600">{entry.lost}</td>
                <td className="py-3 px-2 text-center">{entry.tied}</td>
                <td className="py-3 px-2 text-center">{entry.noResult}</td>
                <td className="py-3 px-2 text-center font-bold text-ipl-blue">{entry.points}</td>
                <td className="py-3 px-2 text-center font-medium">
                  <span className={entry.netRunRate >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {entry.netRunRate > 0 ? '+' : ''}{entry.netRunRate.toFixed(3)}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex justify-center space-x-1">
                    {entry.form.slice(-5).map((result, i) => (
                      <span
                        key={i}
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white ${
                          result === 'W' ? 'bg-green-500' :
                          result === 'L' ? 'bg-red-500' :
                          result === 'T' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`}
                      >
                        {result}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-3">
        {pointsTable.entries.map((entry) => (
          <div key={entry.team.id} className={`p-4 rounded-lg ${getPositionStyles(entry.position)}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-lg">{entry.position}</span>
                  {getPositionIndicator(entry.position)}
                </div>
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: entry.team.color || '#333' }}
                >
                  {entry.team.shortName.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{entry.team.shortName}</div>
                  <div className="text-sm text-gray-600">{entry.team.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-ipl-blue">{entry.points}</div>
                <div className="text-xs text-gray-500">pts</div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="font-medium">{entry.matchesPlayed}</div>
                <div className="text-xs text-gray-500">M</div>
              </div>
              <div className="text-center">
                <div className="font-medium text-green-600">{entry.won}</div>
                <div className="text-xs text-gray-500">W</div>
              </div>
              <div className="text-center">
                <div className="font-medium text-red-600">{entry.lost}</div>
                <div className="text-xs text-gray-500">L</div>
              </div>
              <div className="text-center">
                <div className={`font-medium ${entry.netRunRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {entry.netRunRate > 0 ? '+' : ''}{entry.netRunRate.toFixed(3)}
                </div>
                <div className="text-xs text-gray-500">NRR</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-gray-500">Recent form:</span>
              <div className="flex space-x-1">
                {entry.form.slice(-5).map((result, i) => (
                  <span
                    key={i}
                    className={`w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white ${
                      result === 'W' ? 'bg-green-500' :
                      result === 'L' ? 'bg-red-500' :
                      result === 'T' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-100 border-l-4 border-green-500"></div>
            <span>Playoff Qualification</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-100 border-l-4 border-blue-500"></div>
            <span>Eliminator</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>M: Matches</span>
            <span>W: Won</span>
            <span>L: Lost</span>
            <span>T: Tied</span>
            <span>NR: No Result</span>
            <span>NRR: Net Run Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getPositionStyles(position: number): string {
  if (position <= 2) {
    return 'bg-green-50 border-l-4 border-green-500';
  } else if (position <= 4) {
    return 'bg-blue-50 border-l-4 border-blue-500';
  }
  return 'bg-white';
}

function getPositionIndicator(position: number) {
  if (position <= 2) {
    return <div className="w-2 h-2 bg-green-500 rounded-full ml-1"></div>;
  } else if (position <= 4) {
    return <div className="w-2 h-2 bg-blue-500 rounded-full ml-1"></div>;
  }
  return null;
}