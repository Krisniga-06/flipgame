import React from 'react';
import { THEMES, ThemeType } from '../constants/themes';

interface ControlPanelProps {
  activeTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  onReset: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  activeTheme,
  onThemeChange,
  onReset,
}) => {
  return (
    <div className="w-full max-w-md sm:max-w-lg mx-auto mb-4 sm:mb-6">
      {/* Glass Panel wrapper */}
      <div className="flex items-center justify-between gap-2 p-2 sm:p-3 rounded-2xl glass-panel border border-white/5">
        
        {/* Theme Selector */}
        <div className="flex items-center gap-1">
          {Object.values(THEMES).map((theme) => {
            const isActive = theme.id === activeTheme;
            return (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={`flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'bg-white/10 text-white border border-white/15 shadow-[0_0_12px_rgba(255,255,255,0.06)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
                title={`Switch to ${theme.name} theme`}
              >
                <span className="text-sm sm:text-base">{theme.icon}</span>
                <span className="hidden sm:inline">{theme.name}</span>
              </button>
            );
          })}
        </div>

        {/* Restart Button */}
        <button
          onClick={onReset}
          className="flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/20 hover:border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.1)] hover:shadow-[0_0_18px_rgba(244,63,94,0.2)] transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          title="Restart Game"
        >
          <svg
            className="w-3.5 h-3.5 animate-spin-hover"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3"
            />
          </svg>
          <span>Restart</span>
        </button>

      </div>
    </div>
  );
};
export default ControlPanel;
