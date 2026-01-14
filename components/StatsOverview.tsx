import React, { useMemo } from 'react';
import { AttendedGame, FanProfile } from '../types';
import { Trophy, TrendingUp, Frown, Activity } from 'lucide-react';
import { NPB_TEAMS } from '../constants';

interface StatsOverviewProps {
  games: AttendedGame[];
  profile: FanProfile;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ games, profile }) => {
  const stats = useMemo(() => {
    const completedGames = games.filter(g => g.result && !g.isLoading);
    
    let wins = 0;
    let losses = 0;
    let draws = 0;
    let streak = 0; // positive for win streak, negative for loss streak

    completedGames.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    completedGames.forEach(game => {
      if (!game.result) return;
      
      // Determine if a favorite team played
      // Matches strictly on the winner name matching a favorite team's name
      // OR looser name matching.
      // We need to map team IDs to names for accurate comparison
      const favTeamNames = profile.favoriteTeams.map(id => NPB_TEAMS.find(t => t.id === id)?.name);
      const favShortNames = profile.favoriteTeams.map(id => NPB_TEAMS.find(t => t.id === id)?.shortName);

      const winner = game.result.winner;
      const isFavWinner = favTeamNames.some(n => winner.includes(n || "!!!")) || favShortNames.some(n => winner.includes(n || "!!!"));
      
      // Rough heuristic: if our userTeam input matches the winner, we count it as a win.
      // If we are tracking favorites, we prioritize that.
      // If user has NO favorites, we assume the 'userTeam' they entered is who they rooted for.
      
      let userRootedForWinner = false;
      let userRootedForLoser = false;

      if (profile.favoriteTeams.length > 0) {
        if (isFavWinner) {
          userRootedForWinner = true;
        } else {
            // Check if a favorite team played but lost
            const homeIsFav = favTeamNames.some(n => game.result?.homeTeam.includes(n || "!!!")) || favShortNames.some(n => game.result?.homeTeam.includes(n || "!!!"));
            const awayIsFav = favTeamNames.some(n => game.result?.awayTeam.includes(n || "!!!")) || favShortNames.some(n => game.result?.awayTeam.includes(n || "!!!"));
            
            if (homeIsFav || awayIsFav) {
                userRootedForLoser = true;
            }
        }
      } else {
        // Fallback to userTeam string matching
        if (game.userTeam && winner.includes(game.userTeam)) {
          userRootedForWinner = true;
        } else if (game.result.winner !== 'Draw') {
            userRootedForLoser = true;
        }
      }

      if (userRootedForWinner) {
        wins++;
        streak = streak >= 0 ? streak + 1 : 1;
      } else if (userRootedForLoser) {
        losses++;
        streak = streak <= 0 ? streak - 1 : -1;
      } else {
        draws++;
      }
    });

    const total = wins + losses + draws;
    const rate = total > 0 ? ((wins / total) * 100).toFixed(1) : "0.0";

    return { wins, losses, draws, rate, streak, total };
  }, [games, profile]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col justify-between">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span className="text-xs uppercase font-bold tracking-wider">Win Rate</span>
        </div>
        <div className="text-3xl font-black text-white">{stats.rate}%</div>
        <div className="text-xs text-slate-500 mt-1">{stats.wins}W - {stats.losses}L</div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col justify-between">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-xs uppercase font-bold tracking-wider">Games</span>
        </div>
        <div className="text-3xl font-black text-white">{stats.total}</div>
        <div className="text-xs text-slate-500 mt-1">Attended</div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col justify-between">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
            <Activity className="w-4 h-4 text-orange-400" />
            <span className="text-xs uppercase font-bold tracking-wider">Streak</span>
        </div>
        <div className={`text-3xl font-black ${stats.streak > 0 ? 'text-emerald-400' : stats.streak < 0 ? 'text-red-400' : 'text-slate-200'}`}>
          {stats.streak > 0 ? `W${stats.streak}` : stats.streak < 0 ? `L${Math.abs(stats.streak)}` : '-'}
        </div>
        <div className="text-xs text-slate-500 mt-1">Current Form</div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col justify-between group cursor-help relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Frown className="w-16 h-16" />
        </div>
        
        <div className="flex items-center gap-2 text-slate-400 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Favorite Teams</span>
        </div>
        <div className="text-xl font-bold text-white truncate">
             {profile.favoriteTeams.length > 0 
                ? profile.favoriteTeams.map(id => NPB_TEAMS.find(t => t.id === id)?.shortName).join(', ') 
                : <span className="text-slate-500 text-sm font-normal">No teams selected</span>}
        </div>
        <div className="text-xs text-slate-500 mt-1">
            Affects win rate calculation
        </div>
      </div>
    </div>
  );
};