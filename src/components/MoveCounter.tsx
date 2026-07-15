import React from 'react';

interface MoveCounterProps {
  moves: number;
}

export const MoveCounter: React.FC<MoveCounterProps> = ({ moves }) => {
  return (
    <div className="flex flex-col items-center justify-center py-2 px-4 rounded-2xl glass-panel min-w-[90px] sm:min-w-[110px] border border-white/5 select-none">
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-400/70 font-semibold mb-0.5 sm:mb-1">
        Moves
      </span>
      <span className="text-xl sm:text-2xl font-mono font-bold text-pastel-purple drop-shadow-[0_0_8px_rgba(232,196,255,0.25)]">
        {String(moves).padStart(2, '0')}
      </span>
    </div>
  );
};
