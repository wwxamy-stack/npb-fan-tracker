import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface QuickEntryProps {
  onParse: (text: string) => Promise<void>;
  isProcessing: boolean;
}

export const QuickEntry: React.FC<QuickEntryProps> = ({ onParse, isProcessing }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onParse(input);
    setInput('');
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
      <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
        <span className="text-emerald-400">⚡</span> Quick Entry
      </h2>
      <form onSubmit={handleSubmit} className="relative">
        <textarea
          className="w-full bg-slate-900 text-white rounded-lg p-4 pr-12 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none resize-none h-24 transition-all"
          placeholder="e.g., May 5th Hawks game, next day Seibu..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isProcessing}
        />
        <button
          type="submit"
          disabled={isProcessing || !input.trim()}
          className="absolute bottom-4 right-4 p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </form>
      <p className="text-slate-400 text-sm mt-2">
        AI will parse dates and teams automatically.
      </p>
    </div>
  );
};