import React from 'react';
import { Trash2, X } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistorySidebarProps {
  history: HistoryItem[];
  onClear: () => void;
  onClose?: () => void;
}

export default function HistorySidebar({ history, onClear, onClose }: HistorySidebarProps) {
  return (
    <div className="h-full flex flex-col bg-slate-900/50 rounded-3xl border border-slate-800 backdrop-blur-md overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-slate-300 font-medium">History</h3>
        <div className="flex gap-2">
           <button 
             onClick={onClear} 
             disabled={history.length === 0}
             className="p-2 text-slate-500 hover:text-red-400 disabled:opacity-30 transition-colors"
             title="Clear History"
           >
             <Trash2 size={16} />
           </button>
           {onClose && (
             <button onClick={onClose} className="p-2 text-slate-500 hover:text-white">
                <X size={16} />
             </button>
           )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-600 text-sm italic">
            No history yet
          </div>
        ) : (
          history.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-1 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700 group cursor-pointer">
              <div className="text-slate-400 text-xs font-mono break-all">{item.expression}</div>
              <div className="text-slate-100 text-lg font-medium text-right group-hover:text-blue-400 transition-colors">{item.result}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}