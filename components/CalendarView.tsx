import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { NPB_TEAMS } from '../constants';

interface CalendarViewProps {
  onAddGame: (date: string, team: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ onAddGame }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1)); // Default to May 2025 as per request
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<string>(NPB_TEAMS[0].id);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="h-20 bg-slate-900/50 border border-slate-800" />);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    const isSelected = selectedDate === dateStr;
    days.push(
      <div 
        key={i} 
        onClick={() => setSelectedDate(dateStr)}
        className={`h-20 border border-slate-800 p-2 cursor-pointer transition-all hover:bg-slate-700 relative
          ${isSelected ? 'bg-slate-800 ring-2 ring-emerald-500 z-10' : 'bg-slate-900'}
        `}
      >
        <span className={`text-sm font-bold ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`}>{i}</span>
        {isSelected && (
           <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90 animate-fade-in">
              <Plus className="w-6 h-6 text-emerald-500" />
           </div>
        )}
      </div>
    );
  }

  const handleConfirmAdd = () => {
    if (selectedDate && selectedTeam) {
      const teamName = NPB_TEAMS.find(t => t.id === selectedTeam)?.name || "Unknown";
      onAddGame(selectedDate, teamName);
      setSelectedDate(null);
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-slate-700">
            <h2 className="text-lg font-bold text-white">
                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="p-2 hover:bg-slate-700 rounded-lg text-slate-300">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={handleNextMonth} className="p-2 hover:bg-slate-700 rounded-lg text-slate-300">
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 text-center border-b border-slate-700 bg-slate-900">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-2 text-xs font-bold text-slate-500 uppercase">{day}</div>
            ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7">
            {days}
        </div>

        {/* Action Bar (Only when date selected) */}
        {selectedDate && (
            <div className="p-4 bg-slate-800 border-t border-slate-700 animate-slide-up flex flex-col md:flex-row gap-4 items-center">
                <span className="text-white font-medium">Add Game on {selectedDate}:</span>
                <select 
                    value={selectedTeam} 
                    onChange={(e) => setSelectedTeam(e.target.value)}
                    className="bg-slate-900 text-white p-2 rounded-lg border border-slate-600 focus:border-emerald-500 outline-none flex-grow"
                >
                    {NPB_TEAMS.map(team => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                </select>
                <button 
                    onClick={handleConfirmAdd}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-bold transition-colors w-full md:w-auto"
                >
                    Add Game
                </button>
                <button 
                    onClick={() => setSelectedDate(null)}
                    className="text-slate-400 hover:text-white px-4 py-2"
                >
                    Cancel
                </button>
            </div>
        )}
    </div>
  );
};