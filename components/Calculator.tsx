import React, { useState } from 'react';
import { History } from 'lucide-react';
import Display from './Display';
import Keypad from './Keypad';

interface CalculatorProps {
  onCalculate: (expression: string, result: string) => void;
  onToggleHistory: () => void;
  isHistoryOpen: boolean;
}

export default function Calculator({ onCalculate, onToggleHistory, isHistoryOpen }: CalculatorProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const [expression, setExpression] = useState('');
  const [lastWasResult, setLastWasResult] = useState(false);

  // --- Standard Calculator Logic ---

  const handleNumber = (num: string) => {
    if (lastWasResult) {
      setDisplayValue(num);
      setExpression('');
      setLastWasResult(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleOperator = (op: string) => {
    setLastWasResult(false);
    if (expression && displayValue === '0') {
        // If we just hit an operator after another, ideally we replace the last one.
        // For simplicity in this version, we just append.
    }
    setExpression(expression + displayValue + ' ' + op + ' ');
    setDisplayValue('0');
  };

  const handleClear = () => {
    setDisplayValue('0');
    setExpression('');
    setLastWasResult(false);
  };

  const handleDelete = () => {
    if (lastWasResult) return;
    if (displayValue.length === 1) {
      setDisplayValue('0');
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
  };

  const handleDecimal = () => {
    if (lastWasResult) {
      setDisplayValue('0.');
      setExpression('');
      setLastWasResult(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const calculateResult = () => {
    try {
      const fullExpression = expression + displayValue;
      
      // Allow only numbers, operators, parens, dot, math functions, and our specific symbols
      // We perform replacement of × to * and ÷ to / for evaluation
      const evalExpression = fullExpression
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

      if (!/^[0-9+\-*/().\s%Math\w]*$/.test(evalExpression)) {
        throw new Error("Invalid characters");
      }

      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + evalExpression)();
      
      if (!isFinite(result) || isNaN(result)) {
        throw new Error("Error");
      }

      const formattedResult = String(parseFloat(result.toFixed(8))); // Avoid float precision errors
      
      onCalculate(fullExpression, formattedResult);
      setDisplayValue(formattedResult);
      setExpression('');
      setLastWasResult(true);
    } catch (e) {
      setDisplayValue('Error');
      setLastWasResult(true);
    }
  };

  const handleScientific = (func: string) => {
     try {
       const current = parseFloat(displayValue);
       let res = 0;
       let expr = '';
       
       switch(func) {
         case 'sin': res = Math.sin(current); expr = `sin(${current})`; break;
         case 'cos': res = Math.cos(current); expr = `cos(${current})`; break;
         case 'tan': res = Math.tan(current); expr = `tan(${current})`; break;
         case 'sqrt': res = Math.sqrt(current); expr = `√(${current})`; break;
         case 'sq': res = Math.pow(current, 2); expr = `sq(${current})`; break;
         default: return;
       }
       
       const formatted = String(parseFloat(res.toFixed(8)));
       setDisplayValue(formatted);
       onCalculate(expr, formatted);
       setLastWasResult(true);
     } catch (e) {
       setDisplayValue('Error');
     }
  };

  // --- Renders ---

  return (
    <div className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800 flex flex-col h-[600px]">
      
      {/* Header */}
      <div className="bg-slate-950 p-4 flex items-center justify-between border-b border-slate-800 h-[72px]">
        <div className="text-slate-400 text-sm font-medium px-2">
            Scientific Mode
        </div>
        
        <button 
          onClick={onToggleHistory}
          className={`p-2 rounded-full transition-colors ${isHistoryOpen ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}
        >
          <History size={18} />
        </button>
      </div>

      {/* Display Area */}
      <Display 
        value={displayValue} 
        expression={expression} 
      />

      {/* Input Area */}
      <div className="flex-1 bg-slate-900 p-4 flex flex-col justify-end">
          <Keypad 
            onNumber={handleNumber}
            onOperator={handleOperator}
            onClear={handleClear}
            onDelete={handleDelete}
            onEqual={calculateResult}
            onDecimal={handleDecimal}
            onScientific={handleScientific}
          />
      </div>
    </div>
  );
}