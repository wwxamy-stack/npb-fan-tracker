import React, { useMemo } from 'react';
import { AttendedGame, Team } from '../types';
import { NPB_TEAMS, TEAM_STADIUMS } from '../constants';
import { MapPin, Users, Ticket } from 'lucide-react';

interface AnalyticsViewProps {
  games: AttendedGame[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ games }) => {
  const analytics = useMemo(() => {
    const totalGames = games.length;
    
    // Calculate Stadium frequency
    const locations: Record<string, number> = {};
    const teamsSeen: Record<string, number> = {};

    games.forEach(game => {
        // Location
        let loc = game.location;
        if (!loc && game.result) {
            // Infer location from home team if result is available and location wasn't explicitly set
            const homeTeamObj = NPB_TEAMS.find(t => t.name === game.result?.homeTeam || t.shortName === game.result?.homeTeam);
            if (homeTeamObj) {
                loc = TEAM_STADIUMS[homeTeamObj.id];
            }
        }
        const finalLoc = loc || "Unknown Stadium";
        locations[finalLoc] = (locations[finalLoc] || 0) + 1;

        // Teams Seen
        // Assuming we saw userTeam, and if result exists, we saw both home and away
        const teamsInGame = new Set<string>();
        
        // Check userTeam string against list
        const userTeamObj = NPB_TEAMS.find(t => game.userTeam.toLowerCase().includes(t.shortName.toLowerCase()));
        if (userTeamObj) teamsInGame.add(userTeamObj.name);
        
        if (game.result) {
            teamsInGame.add(game.result.homeTeam);
            teamsInGame.add(game.result.awayTeam);
        }

        teamsInGame.forEach(tName => {
            teamsSeen[tName] = (teamsSeen[tName] || 0) + 1;
        });
    });

    const sortedLocations = Object.entries(locations).sort((a, b) => b[1] - a[1]);
    const sortedTeams = Object.entries(teamsSeen).sort((a, b) => b[1] - a[1]);

    return { totalGames, sortedLocations, sortedTeams };
  }, [games]);

  return (
    <div className="space-y-6">
       {/* Top Metric */}
       <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex items-center justify-between">
           <div>
               <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Total Games Went</p>
               <p className="text-4xl font-black text-white mt-1">{analytics.totalGames}</p>
           </div>
           <div className="bg-blue-500/20 p-3 rounded-full">
               <Ticket className="w-8 h-8 text-blue-400" />
           </div>
       </div>

       <div className="grid md:grid-cols-2 gap-6">
           {/* Locations */}
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-emerald-400" /> Top Locations
                </h3>
                <div className="space-y-3">
                    {analytics.sortedLocations.slice(0, 5).map(([loc, count], idx) => (
                        <div key={loc} className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm truncate pr-4">{loc}</span>
                            <div className="flex items-center gap-2">
                                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-emerald-500 rounded-full" 
                                        style={{ width: `${(count / analytics.totalGames) * 100}%` }}
                                    ></div>
                                </div>
                                <span className="text-white font-mono text-sm w-4 text-right">{count}</span>
                            </div>
                        </div>
                    ))}
                    {analytics.sortedLocations.length === 0 && <span className="text-slate-500 text-sm">No data available</span>}
                </div>
           </div>

           {/* Teams Seen */}
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-400" /> Teams Seen
                </h3>
                <div className="space-y-3">
                    {analytics.sortedTeams.slice(0, 5).map(([team, count], idx) => (
                        <div key={team} className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm truncate pr-4">{team}</span>
                            <div className="flex items-center gap-2">
                                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-indigo-500 rounded-full" 
                                        style={{ width: `${(count / (analytics.totalGames * 2)) * 100 * 2}%` }} // simplistic scaling
                                    ></div>
                                </div>
                                <span className="text-white font-mono text-sm w-4 text-right">{count}</span>
                            </div>
                        </div>
                    ))}
                    {analytics.sortedTeams.length === 0 && <span className="text-slate-500 text-sm">No data available</span>}
                </div>
           </div>
       </div>
    </div>
  );
};