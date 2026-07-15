'use client';

import React from 'react';
import { useGameState } from '../hooks/useGameState';
import { Board } from '../components/Board';
import { Timer } from '../components/Timer';
import { MoveCounter } from '../components/MoveCounter';
import { ControlPanel } from '../components/ControlPanel';
import { WinModal } from '../components/WinModal';

export default function Home() {
  const {
    cards,
    moves,
    elapsedTime,
    isWon,
    activeTheme,
    flipCard,
    resetGame,
    changeTheme,
  } = useGameState();

  const solvedPairs = cards.filter(c => c.isSolved).length / 2;
  const totalPairs = 8;
  const progressPercent = (solvedPairs / totalPairs) * 100;

  return (
    <main className="flex-1 w-full flex flex-col items-center justify-between py-6 px-4 md:py-10 select-none max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-5 sm:mb-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-pastel-teal via-pastel-purple to-pastel-pink drop-shadow-[0_0_15px_rgba(158,243,251,0.2)]">
          NEON FLIP
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
          A premium memory card puzzle
        </p>
      </div>

      {/* Info Panel (Timer, Move Counter, and Progress bar) */}
      <div className="w-full max-w-md sm:max-w-lg mb-3">
        <div className="flex justify-between items-center gap-2 sm:gap-3 mb-2">
          <Timer time={elapsedTime} />
          
          {/* Visual Pair Progress Indicator */}
          <div className="flex-1 flex flex-col items-center justify-center py-2 px-3 rounded-2xl glass-panel border border-white/5 select-none text-center">
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-400/70 font-semibold mb-1">
              Progress
            </span>
            <div className="flex items-center gap-2 w-full px-1">
              <div className="flex-1 h-2 rounded-full bg-slate-900/80 border border-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pastel-teal to-pastel-purple shadow-[0_0_8px_rgba(232,196,255,0.4)] transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-slate-300 min-w-[30px]">
                {solvedPairs}/{totalPairs}
              </span>
            </div>
          </div>

          <MoveCounter moves={moves} />
        </div>
      </div>

      {/* Control Panel (Theme switcher, restart button) */}
      <ControlPanel
        activeTheme={activeTheme}
        onThemeChange={changeTheme}
        onReset={() => resetGame()}
      />

      {/* Game Board */}
      <div className="w-full flex-1 flex items-center justify-center mb-6">
        <Board cards={cards} onCardClick={flipCard} />
      </div>

      {/* Footer / Instructions */}
      <footer className="text-center text-[10px] sm:text-xs text-slate-500 max-w-xs sm:max-w-sm">
        <p>First flip starts the timer. Switch themes at any time. Solve the grid in the fewest moves!</p>
      </footer>

      {/* Victory Modal */}
      <WinModal
        isOpen={isWon}
        moves={moves}
        elapsedTime={elapsedTime}
        onPlayAgain={() => resetGame()}
      />
    </main>
  );
}
