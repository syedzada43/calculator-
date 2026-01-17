import React, { useState } from 'react';
import Calculator from './components/Calculator';
import HistorySidebar from './components/HistorySidebar';

export default function App() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<Array<{ expression: string; result: string }>>([]);

  const addToHistory = (expression: string, result: string) => {
    setHistory((prev) => [{ expression, result }, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <main className="relative z-10 w-full max-w-sm sm:max-w-4xl flex gap-6 items-start justify-center">
        
        {/* Main Calculator Unit */}
        <div className="flex-1 w-full max-w-[380px]">
           <Calculator 
              onCalculate={addToHistory} 
              onToggleHistory={() => setIsHistoryOpen(!isHistoryOpen)}
              isHistoryOpen={isHistoryOpen}
           />
        </div>

        {/* Desktop Sidebar (History) */}
        <div className={`hidden sm:block w-80 transition-all duration-300 ${isHistoryOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10 w-0 overflow-hidden'}`}>
           <HistorySidebar history={history} onClear={clearHistory} />
        </div>

        {/* Mobile History Drawer (Overlay) */}
        {isHistoryOpen && (
          <div className="sm:hidden absolute inset-0 z-50 flex justify-end">
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
              onClick={() => setIsHistoryOpen(false)}
            />
            <div className="relative w-3/4 max-w-xs h-full bg-slate-900 shadow-2xl p-4 animate-in slide-in-from-right">
              <HistorySidebar history={history} onClear={clearHistory} onClose={() => setIsHistoryOpen(false)} />
            </div>
          </div>
        )}
      </main>
      
      {/* Footer Info */}
      <div className="absolute bottom-4 text-slate-500 text-xs flex gap-2 items-center">
        <span>Simple Calculator</span>
        <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
        <span className="flex items-center gap-1">
           v1.0
        </span>
      </div>
    </div>
  );
}