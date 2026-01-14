import React, { useMemo } from 'react';
import { AttendedGame, FanProfile } from '../types';
import { TeamSelector } from './TeamSelector';
import { Trophy, Frown, Minus } from 'lucide-react';
import { NPB_TEAMS } from '../constants';

interface WinRateViewProps {
  games: AttendedGame[];
  profile: FanProfile;
  onUpdateProfile: (profile: FanProfile) => void;
}

export const WinRateView: React.FC<WinRateViewProps> = ({ games, profile, onUpdateProfile }) => {
  
  const stats = useMemo(() => {
    // Only count completed games that involve a favorite team
    const validGames = games
        .filter(g => g.result && !g.isLoading)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const results: ('W' | 'L' | 'D')[] = [];
    
    validGames.forEach(game => {
        if (!game.result) return;

        const homeTeamId = NPB_TEAMS.find(t => game.result?.homeTeam.includes(t.name) || game.result?.homeTeam.includes(t.shortName))?.id;
        const awayTeamId = NPB_TEAMS.find(t => game.result?.awayTeam.includes(t.name) || game.result?.awayTeam.includes(t.shortName))?.id;

        const isHomeFav = homeTeamId && profile.favoriteTeams.includes(homeTeamId);
        const isAwayFav = awayTeamId && profile.favoriteTeams.includes(awayTeamId);

        // If neither team is a favorite, ignore this game for "Personal Win Rate"
        if (!isHomeFav && !isAwayFav) return;

        const winner = game.result.winner;
        
        if (winner === 'Draw') {
            results.push('D');
            return;
        }

        // Determine if favorite won
        let favoriteWon = false;
        
        // Helper to check if winner string matches a team
        const checkWinner = (teamId: string) => {
             const t = NPB_TEAMS.find(team => team.id === teamId);
             if (!t) return false;
             return winner.includes(t.name) || winner.includes(t.shortName);
        };

        if (isHomeFav && checkWinner(homeTeamId!)) favoriteWon = true;
        if (isAwayFav && checkWinner(awayTeamId!)) favoriteWon = true;

        results.push(favoriteWon ? 'W' : 'L');
    });

    const wins = results.filter(r => r === 'W').length;
    const losses = results.filter(r => r === 'L').length;
    // Draws are ignored for win rate calculation as per prompt
    const totalDecisive = wins + losses;
    const rate = totalDecisive > 0 ? ((wins / totalDecisive) * 100).toFixed(1) : "0.0";

    return { wins, losses, rate, results };
  }, [games, profile]);

  return (
    <div className="space-y-6">
      <TeamSelector profile={profile} onUpdate={onUpdateProfile} />

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500"></div>
        
        <h2 className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-4">Personal Win Rate</h2>
        
        <div className="flex items-center justify-center gap-4 mb-2">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <span className="text-6xl md:text-8xl font-black text-white tracking-tighter">
                {stats.rate}%
            </span>
        </div>
        
        <p className="text-slate-500 font-medium">
            Based on {stats.wins + stats.losses} decisive games
        </p>

        {/* Streak Viz */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
            {stats.results.map((res, idx) => (
                <div 
                    key={idx}
                    title={res === 'W' ? 'Win' : res === 'L' ? 'Loss' : 'Draw'} 
                    className={`w-4 h-4 rounded-full shadow-inner
                        ${res === 'W' ? 'bg-emerald-500 shadow-emerald-500/50' : 
                          res === 'L' ? 'bg-red-500 shadow-red-500/50' : 'bg-slate-600'}
                    `}
                />
            ))}
             {stats.results.length === 0 && <span className="text-slate-600 italic text-sm">No valid games yet</span>}
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-900/20 border border-emerald-500/20 p-6 rounded-xl flex flex-col items-center">
             <span className="text-emerald-400 font-bold text-3xl">{stats.wins}</span>
             <span className="text-emerald-500/70 text-sm uppercase font-bold mt-1">Wins</span>
        </div>
        <div className="bg-red-900/20 border border-red-500/20 p-6 rounded-xl flex flex-col items-center">
             <span className="text-red-400 font-bold text-3xl">{stats.losses}</span>
             <span className="text-red-500/70 text-sm uppercase font-bold mt-1">Losses</span>
        </div>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-lg text-xs text-slate-500 text-center">
         * Win rate is calculated only for games where your Favorite Teams played. Draws are excluded.
      </div>
    </div>
  );
};