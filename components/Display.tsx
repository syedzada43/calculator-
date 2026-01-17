import React from 'react';

interface DisplayProps {
  value: string;
  expression: string;
}

export default function Display({ value, expression }: DisplayProps) {
  return (
    <div className="h-40 px-6 py-4 flex flex-col items-end justify-end break-words w-full">
      <div className="text-slate-400 text-sm font-mono h-6 mb-1 opacity-70 tracking-wide text-right w-full overflow-hidden text-ellipsis whitespace-nowrap">
        {expression}
      </div>
      <div className={`text-5xl font-light tracking-tighter w-full text-right transition-all ${value.length > 10 ? 'text-3xl' : 'text-5xl'}`}>
        {value}
      </div>
    </div>
  );
}