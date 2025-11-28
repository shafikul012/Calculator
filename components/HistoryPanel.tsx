import React from 'react';
import { HistoryItem } from '../types';
import { Clock, Trash2, Bot, Calculator } from 'lucide-react';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  onExplain: (item: HistoryItem) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear, onExplain }) => {
  return (
    <div className="flex flex-col h-full bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div className="flex items-center gap-2 text-gray-400">
          <Clock size={16} />
          <span className="text-sm font-semibold uppercase tracking-wider">History</span>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="text-red-400 hover:text-red-300 p-1 rounded-md hover:bg-red-400/10 transition-colors"
            title="Clear History"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-2">
            <Clock size={32} className="opacity-20" />
            <span className="text-sm">No calculations yet</span>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id}
              className="group p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-transparent hover:border-gray-700 transition-all cursor-pointer relative"
              onClick={() => onSelect(item)}
            >
              <div className="text-calc-textDim text-sm font-mono mb-1 break-all pr-4">{item.expression}</div>
              <div className="text-calc-accent text-lg font-bold font-mono text-right">{item.result}</div>
              
              {/* Context Menu / Explain Button */}
              <div className="mt-2 pt-2 border-t border-gray-700/50 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onExplain(item);
                    }}
                    className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                  >
                      <Bot size={12} />
                      Explain
                  </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;