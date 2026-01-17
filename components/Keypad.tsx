import React from 'react';
import { ButtonType } from '../types';
import { Delete, Minus, Plus, Equal } from 'lucide-react';

interface KeypadProps {
  onNumber: (num: string) => void;
  onOperator: (op: string) => void;
  onClear: () => void;
  onDelete: () => void;
  onEqual: () => void;
  onDecimal: () => void;
  onScientific: (func: string) => void;
}

interface ButtonConfig {
  label: React.ReactNode | string;
  val: string;
  type: ButtonType;
  cols?: number; // Span columns
}

export default function Keypad({ 
  onNumber, onOperator, onClear, onDelete, onEqual, onDecimal, onScientific 
}: KeypadProps) {
  
  const buttons: ButtonConfig[] = [
    { label: 'AC', val: 'AC', type: ButtonType.Action },
    { label: <Delete size={20} />, val: 'DEL', type: ButtonType.Action },
    { label: '%', val: '%', type: ButtonType.Scientific },
    { label: '÷', val: '÷', type: ButtonType.Operator },
    
    { label: 'sin', val: 'sin', type: ButtonType.Scientific },
    { label: 'cos', val: 'cos', type: ButtonType.Scientific },
    { label: 'tan', val: 'tan', type: ButtonType.Scientific },
    { label: '√', val: 'sqrt', type: ButtonType.Scientific },

    { label: '7', val: '7', type: ButtonType.Number },
    { label: '8', val: '8', type: ButtonType.Number },
    { label: '9', val: '9', type: ButtonType.Number },
    { label: '×', val: '×', type: ButtonType.Operator },

    { label: '4', val: '4', type: ButtonType.Number },
    { label: '5', val: '5', type: ButtonType.Number },
    { label: '6', val: '6', type: ButtonType.Number },
    { label: <Minus size={20} />, val: '-', type: ButtonType.Operator },

    { label: '1', val: '1', type: ButtonType.Number },
    { label: '2', val: '2', type: ButtonType.Number },
    { label: '3', val: '3', type: ButtonType.Number },
    { label: <Plus size={20} />, val: '+', type: ButtonType.Operator },

    { label: '0', val: '0', type: ButtonType.Number, cols: 2 },
    { label: '.', val: '.', type: ButtonType.Number },
    { label: <Equal size={20} />, val: '=', type: ButtonType.Action },
  ];

  const handleClick = (btn: ButtonConfig) => {
    switch (btn.type) {
      case ButtonType.Number:
        if (btn.val === '.') onDecimal();
        else onNumber(btn.val);
        break;
      case ButtonType.Operator:
        onOperator(btn.val);
        break;
      case ButtonType.Action:
        if (btn.val === 'AC') onClear();
        if (btn.val === 'DEL') onDelete();
        if (btn.val === '=') onEqual();
        break;
      case ButtonType.Scientific:
         if (btn.val === '%') onOperator('%'); // Treat % as operator for simple calc logic
         else onScientific(btn.val);
         break;
    }
  };

  const getButtonStyle = (btn: ButtonConfig) => {
    // Base styles
    let base = "h-14 sm:h-16 rounded-2xl flex items-center justify-center text-lg font-medium transition-transform active:scale-95 duration-100 select-none ";
    
    switch (btn.type) {
      case ButtonType.Number:
        base += "bg-slate-800 text-slate-100 hover:bg-slate-700";
        break;
      case ButtonType.Operator:
        base += "bg-orange-600 text-white hover:bg-orange-500 shadow-lg shadow-orange-900/20 text-2xl pb-1"; // Increased text size for ×÷
        break;
      case ButtonType.Action:
        if (btn.val === '=') base += "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/20";
        else base += "bg-slate-700 text-red-400 hover:bg-slate-600";
        break;
      case ButtonType.Scientific:
        base += "bg-slate-800 text-slate-400 text-sm hover:bg-slate-700";
        break;
    }

    if (btn.cols === 2) base += " col-span-2";

    return base;
  };

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4">
      {buttons.map((btn, idx) => (
        <button
          key={idx}
          className={getButtonStyle(btn)}
          onClick={() => handleClick(btn)}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}