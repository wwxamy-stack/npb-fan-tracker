import React from 'react';
import { AttendedGame } from '../types';
import { Calendar, MapPin, Award, Activity, Trash2, Zap } from 'lucide-react';

interface GameListProps {
  games: AttendedGame[];
  onRemove: (id: string) => void;
}

export const GameList: React.FC<GameListProps> = ({ games, onRemove }) => {
  if (games.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <div className="bg-slate-800/50 inline-flex p-4 rounded-full mb-4">
            <Calendar className="w-8 h-8 opacity-50" />
        </div>
        <p>No games tracked yet. Add some above!</p>
      </div>
    );
  }

  // Sort by date descending
  const sortedGames = [...games].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      {sortedGames.map((game) => (
        <div key={game.id} className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden relative group">
          
          <button 
            onClick={() => onRemove(game.id)}
            className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1"
            title="Remove game"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-white text-lg">{game.date}</p>
                <p className="text-slate-400 text-sm flex items-center gap-1">
                   <MapPin className="w-3 h-3" /> NPB Stadium • {game.userTeam}
                </p>
              </div>
            </div>
            {game.result && !game.isLoading && (
               <div className="text-right">
                  <div className="text-2xl font-black text-white tracking-tight">
                    {game.result.homeScore} - {game.result.awayScore}
                  </div>
                  <div className="text-xs uppercase font-bold tracking-wider text-slate-400">
                     {game.result.winner === 'Draw' ? 'DRAW' : `${game.result.winner} Wins`}
                  </div>
               </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5">
            {game.isLoading ? (
              <div className="flex items-center justify-center py-8 gap-3 text-slate-400 animate-pulse">
                <Zap className="w-5 h-5 animate-bounce" />
                <span>Simulating game data...</span>
              </div>
            ) : game.result ? (
              <div className="space-y-6">
                 {/* Summary */}
                 <p className="text-slate-300 italic border-l-2 border-emerald-500 pl-3">
                    "{game.result.summary}"
                 </p>

                 {/* Stats Grid */}
                 <div className="grid md:grid-cols-2 gap-6">
                    
                    {/* Batters */}
                    <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4" /> Top Batters
                        </h4>
                        <div className="overflow-hidden rounded-lg border border-slate-700">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-900 text-slate-400 text-xs uppercase">
                                    <tr>
                                        <th className="px-3 py-2 font-medium">Player</th>
                                        <th className="px-3 py-2 font-medium text-right">OPS</th>
                                        <th className="px-3 py-2 font-medium text-right">RBI</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700 bg-slate-800">
                                    {game.result.topBatters.map((player, idx) => (
                                        <tr key={idx} className="hover:bg-slate-700/50">
                                            <td className="px-3 py-2 font-medium text-slate-200">{player.name}</td>
                                            <td className="px-3 py-2 text-right text-emerald-400 font-mono">{player.stat1}</td>
                                            <td className="px-3 py-2 text-right text-slate-300 font-mono">{player.stat2}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pitchers */}
                    <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Activity className="w-4 h-4" /> Top Pitchers
                        </h4>
                        <div className="overflow-hidden rounded-lg border border-slate-700">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-900 text-slate-400 text-xs uppercase">
                                    <tr>
                                        <th className="px-3 py-2 font-medium">Player</th>
                                        <th className="px-3 py-2 font-medium text-right">WHIP</th>
                                        <th className="px-3 py-2 font-medium text-right">K</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700 bg-slate-800">
                                    {game.result.topPitchers.map((player, idx) => (
                                        <tr key={idx} className="hover:bg-slate-700/50">
                                            <td className="px-3 py-2 font-medium text-slate-200">{player.name}</td>
                                            <td className="px-3 py-2 text-right text-blue-400 font-mono">{player.stat1}</td>
                                            <td className="px-3 py-2 text-right text-slate-300 font-mono">{player.stat2}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                 </div>
              </div>
            ) : (
                <div className="text-center text-red-400 py-4">
                    Could not load game data.
                </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};