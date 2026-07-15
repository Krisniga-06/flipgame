import React from 'react';

interface TimerProps {
  time: number;
}

export const Timer: React.FC<TimerProps> = ({ time }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center py-2 px-4 rounded-2xl glass-panel min-w-[90px] sm:min-w-[110px] border border-white/5 select-none">
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-400/70 font-semibold mb-0.5 sm:mb-1">
        Time
      </span>
      <span className="text-xl sm:text-2xl font-mono font-bold text-pastel-teal drop-shadow-[0_0_8px_rgba(158,243,251,0.25)]">
        {formatTime(time)}
      </span>
    </div>
  );
};
