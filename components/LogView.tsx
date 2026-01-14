import React, { useState } from 'react';
import { QuickEntry } from './QuickEntry';
import { GameList } from './GameList';
import { CalendarView } from './CalendarView';
import { AttendedGame } from '../types';
import { List, Calendar as CalendarIcon } from 'lucide-react';

interface LogViewProps {
  games: AttendedGame[];
  onParse: (text: string) => Promise<void>;
  isProcessing: boolean;
  onRemoveGame: (id: string) => void;
  onAddGame: (date: string, team: string) => void;
}

export const LogView: React.FC<LogViewProps> = ({ games, onParse, isProcessing, onRemoveGame, onAddGame }) => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  return (
    <div className="space-y-6">
      <QuickEntry onParse={onParse} isProcessing={isProcessing} />

      <div className="flex items-center justify-between mt-8 mb-4">
        <h2 className="text-xl font-bold text-white">Your Games</h2>
        <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
            <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium
                    ${viewMode === 'list' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <List className="w-4 h-4" /> Feed
            </button>
            <button 
                onClick={() => setViewMode('calendar')}
                className={`p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium
                    ${viewMode === 'calendar' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <CalendarIcon className="w-4 h-4" /> Calendar
            </button>
        </div>
      </div>

      <div className="min-h-[300px]">
        {viewMode === 'list' ? (
            <GameList games={games} onRemove={onRemoveGame} />
        ) : (
            <CalendarView onAddGame={onAddGame} />
        )}
      </div>
    </div>
  );
};