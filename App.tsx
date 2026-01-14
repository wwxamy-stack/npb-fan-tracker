import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { LogView } from './components/LogView';
import { WinRateView } from './components/WinRateView';
import { AnalyticsView } from './components/AnalyticsView';
import { AttendedGame, FanProfile } from './types';
import { parseNaturalLanguageInput, fetchGameSimulation } from './services/geminiService';
import { Activity, ClipboardList, TrendingUp, PieChart } from 'lucide-react';

const App: React.FC = () => {
  const [games, setGames] = useState<AttendedGame[]>([]);
  const [profile, setProfile] = useState<FanProfile>({ favoriteTeams: [] });
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'log' | 'winrate' | 'analytics'>('log');

  const addGame = useCallback(async (date: string, team: string, location?: string) => {
    const newGameId = uuidv4();
    const newGame: AttendedGame = {
      id: newGameId,
      date,
      userTeam: team,
      location,
      isLoading: true
    };

    setGames(prev => [newGame, ...prev]);

    try {
      const result = await fetchGameSimulation(date, team);
      setGames(prev => prev.map(g => 
        g.id === newGameId ? { ...g, result, isLoading: false } : g
      ));
    } catch (error) {
      console.error("Failed to fetch game result", error);
      setGames(prev => prev.map(g => 
        g.id === newGameId ? { ...g, isLoading: false } : g
      ));
    }
  }, []);

  const handleNaturalLanguageParse = async (text: string) => {
    setIsProcessing(true);
    try {
      const parsedGames = await parseNaturalLanguageInput(text);
      for (const game of parsedGames) {
        if (game.date && game.userTeam) {
          await addGame(game.date, game.userTeam, game.location);
        }
      }
    } catch (e) {
      console.error(e);
      alert("Failed to parse input. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveGame = (id: string) => {
    setGames(prev => prev.filter(g => g.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 pb-20 font-sans">
      
      {/* Header */}
      <header className="bg-slate-900 sticky top-0 z-50 border-b border-slate-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-center relative">
          <div className="flex items-center gap-2 absolute left-4">
            <div className="bg-emerald-500 p-1.5 rounded-lg transform -rotate-6">
                <Activity className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg md:text-xl font-black tracking-tight text-white hidden md:block">
              NPB <span className="text-emerald-400 font-light">Tracker</span>
            </h1>
          </div>
          
          {/* Mobile-Friendly Tabs */}
          <nav className="flex gap-1 bg-slate-800/50 p-1 rounded-full border border-slate-700/50">
            <button
                onClick={() => setActiveTab('log')}
                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2
                    ${activeTab === 'log' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                <ClipboardList className="w-4 h-4" /> Log
            </button>
            <button
                onClick={() => setActiveTab('winrate')}
                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2
                    ${activeTab === 'winrate' ? 'bg-slate-700 text-emerald-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                <TrendingUp className="w-4 h-4" /> Win Rate
            </button>
            <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2
                    ${activeTab === 'analytics' ? 'bg-slate-700 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                <PieChart className="w-4 h-4" /> Analytics
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6">
        <div className="animate-fade-in-up">
            {activeTab === 'log' && (
                <LogView 
                    games={games} 
                    onParse={handleNaturalLanguageParse} 
                    isProcessing={isProcessing}
                    onRemoveGame={handleRemoveGame}
                    onAddGame={addGame}
                />
            )}
            
            {activeTab === 'winrate' && (
                <WinRateView 
                    games={games} 
                    profile={profile} 
                    onUpdateProfile={setProfile}
                />
            )}

            {activeTab === 'analytics' && (
                <AnalyticsView games={games} />
            )}
        </div>
      </main>
      
      <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;