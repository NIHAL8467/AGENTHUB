
import React from 'react';
import type { EnhancedPrompt } from '../types';

interface HistoryProps {
  history: EnhancedPrompt[];
  onSelect: (prompt: EnhancedPrompt) => void;
  onClear: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-indigo-200">Recent Prompts</h3>
        <button
          onClick={onClear}
          className="text-sm text-pink-400 hover:text-pink-300 transition-colors"
        >
          Clear History
        </button>
      </div>
      <ul className="space-y-3">
        {history.map((item) => (
          <li
            key={item.id}
            onClick={() => onSelect(item)}
            className="p-3 bg-white/10 rounded-lg cursor-pointer hover:bg-white/20 transition-colors"
          >
            <p className="truncate text-gray-200">{item.original}</p>
            <div className="text-xs text-gray-400 mt-1 flex space-x-2">
              <span>{item.tone}</span>
              <span>&bull;</span>
              <span>{item.style}</span>
              <span>&bull;</span>
              <span>{item.platform}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
