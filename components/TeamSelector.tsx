import React, { useState } from 'react';
import { NPB_TEAMS } from '../constants';
import { FanProfile } from '../types';
import { Check, Heart, ChevronDown, ChevronUp } from 'lucide-react';

interface TeamSelectorProps {
  profile: FanProfile;
  onUpdate: (profile: FanProfile) => void;
}

export const TeamSelector: React.FC<TeamSelectorProps> = ({ profile, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleTeam = (teamId: string) => {
    const isSelected = profile.favoriteTeams.includes(teamId);
    let newFavorites;
    if (isSelected) {
      newFavorites = profile.favoriteTeams.filter(id => id !== teamId);
    } else {
      newFavorites = [...profile.favoriteTeams, teamId];
    }
    onUpdate({ ...profile, favoriteTeams: newFavorites });
  };

  const selectedCount = profile.favoriteTeams.length;

  return (
    <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center gap-2">
            <Heart className="text-pink-500 fill-pink-500 w-5 h-5" /> 
            <span className="font-bold text-white">Favorite Teams</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
            <span className="text-sm">
                {selectedCount === 0 ? "Select teams" : `${selectedCount} selected`}
            </span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 pt-0 grid grid-cols-2 md:grid-cols-3 gap-2 animate-fade-in">
            {NPB_TEAMS.filter(t => t.league === 'Pacific').map((team) => { // Highlighting Pacific as per prompt "Pacific League (Hawks...)"
            const isSelected = profile.favoriteTeams.includes(team.id);
            return (
                <button
                key={team.id}
                onClick={() => toggleTeam(team.id)}
                className={`
                    flex items-center justify-between p-3 rounded-lg text-xs md:text-sm font-medium transition-all
                    ${isSelected 
                    ? 'bg-slate-700 border-emerald-500 border text-emerald-400' 
                    : 'bg-slate-900 border-slate-700 border text-slate-300 hover:bg-slate-750 hover:border-slate-600'
                    }
                `}
                >
                <span className="truncate">{team.shortName}</span>
                {isSelected && <Check className="w-4 h-4 ml-1 flex-shrink-0" />}
                </button>
            );
            })}
             {/* Include Central League in a separate group or mixed? Prompt focused on Pacific, but let's allow all for completeness but highlight Pacific */}
             {NPB_TEAMS.filter(t => t.league === 'Central').map((team) => {
            const isSelected = profile.favoriteTeams.includes(team.id);
            return (
                <button
                key={team.id}
                onClick={() => toggleTeam(team.id)}
                className={`
                    flex items-center justify-between p-3 rounded-lg text-xs md:text-sm font-medium transition-all opacity-80
                    ${isSelected 
                    ? 'bg-slate-700 border-emerald-500 border text-emerald-400 opacity-100' 
                    : 'bg-slate-900 border-slate-700 border text-slate-300 hover:bg-slate-750 hover:border-slate-600'
                    }
                `}
                >
                <span className="truncate">{team.shortName}</span>
                {isSelected && <Check className="w-4 h-4 ml-1 flex-shrink-0" />}
                </button>
            );
            })}
        </div>
      )}
    </div>
  );
};