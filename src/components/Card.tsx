import React from 'react';
import { CardState } from '../hooks/useGameState';

interface CardProps {
  card: CardState;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const { isFlipped, isSolved, isMatchAnimating, themeItem } = card;

  return (
    <div
      onClick={onClick}
      className="perspective-1000 w-full aspect-square cursor-pointer group"
      role="button"
      tabIndex={isSolved || isFlipped ? -1 : 0}
      aria-label={`card-${card.id}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div
        className={`relative w-full h-full duration-500 preserve-3d transition-transform ${
          isFlipped ? 'rotate-y-180' : ''
        } ${isMatchAnimating ? 'animate-solved' : ''}`}
      >
        {/* Card Back (Face Down) */}
        <div className="absolute inset-0 w-full h-full rounded-2xl glass-panel backface-hidden flex items-center justify-center border border-white/5 transition-all duration-300 group-hover:border-white/20 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <span className="text-3xl font-extrabold text-slate-500/80 group-hover:text-slate-300 group-hover:scale-110 transition-all duration-300">
            ?
          </span>
        </div>

        {/* Card Front (Face Up) */}
        <div
          className={`absolute inset-0 w-full h-full rounded-2xl backface-hidden rotate-y-180 flex items-center justify-center text-4xl sm:text-5xl border glass-panel transition-all duration-300 ${
            isFlipped ? themeItem.shadowClass : ''
          } ${isSolved ? 'border-solid border-2' : 'border-dashed border-[1.5px]'} ${themeItem.colorClass} ${themeItem.bgColorClass} ${themeItem.borderColorClass}`}
        >
          <span className={isSolved ? 'scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.15)] transition-transform duration-300' : ''}>
            {themeItem.value}
          </span>
        </div>
      </div>
    </div>
  );
};
