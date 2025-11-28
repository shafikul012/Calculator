import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface SmartInputProps {
  onProcess: (query: string) => Promise<void>;
  isProcessing: boolean;
}

const SmartInput: React.FC<SmartInputProps> = ({ onProcess, isProcessing }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onProcess(input);
      setInput('');
    }
  };

  return (
    <div className="mb-6">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
        <div className="relative flex items-center bg-gray-900 border border-gray-700 rounded-xl focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all shadow-lg overflow-hidden">
          <div className="pl-4 text-emerald-400">
            {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI (e.g., '15% of 850 plus tax')..."
            className="w-full bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 py-3 px-3 font-medium text-sm md:text-base"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="pr-4 pl-2 text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default SmartInput;
