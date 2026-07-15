import React from 'react';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  elapsedTime: number;
  onPlayAgain: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  elapsedTime,
  onPlayAgain,
}) => {
  if (!isOpen) return null;

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Calculate efficiency score: 8 pairs / moves. 
  // Perfect game is 8 moves (100%).
  const efficiency = moves > 0 ? Math.min(100, Math.round((8 / moves) * 100)) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blurred Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300" />

      {/* Modal Container */}
      <div className="relative w-full max-w-sm p-6 sm:p-8 rounded-3xl glass-panel-heavy border border-white/10 shadow-[0_0_40px_rgba(158,243,251,0.15)] animate-in fade-in zoom-in-95 duration-300 text-center select-none">
        
        {/* Glowing Ambient Blobs inside modal */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-pastel-purple/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-pastel-teal/10 rounded-full blur-2xl pointer-events-none" />

        {/* Celebration Icon */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-pastel-teal/10 border border-pastel-teal/30 flex items-center justify-center text-3xl animate-bounce shadow-neon-teal">
          🏆
        </div>

        {/* Headings */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
          Game Complete!
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          You matched all pairs successfully.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          
          <div className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
              Time
            </span>
            <span className="text-base sm:text-lg font-mono font-bold text-pastel-teal">
              {formatTime(elapsedTime)}
            </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
              Moves
            </span>
            <span className="text-base sm:text-lg font-mono font-bold text-pastel-purple">
              {moves}
            </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5 animate-pulse">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
              Accuracy
            </span>
            <span className="text-base sm:text-lg font-mono font-bold text-pastel-green">
              {efficiency}%
            </span>
          </div>

        </div>

        {/* Reset/Action Button */}
        <button
          onClick={onPlayAgain}
          className="w-full py-3.5 px-6 rounded-2xl text-sm sm:text-base font-bold bg-pastel-teal/10 hover:bg-pastel-teal/20 text-pastel-teal border border-pastel-teal/20 hover:border-pastel-teal/40 shadow-neon-teal transition-all duration-300 cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
        >
          Play Again
        </button>

      </div>
    </div>
  );
};
export default WinModal;
