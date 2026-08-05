'use client';

import React from 'react';

interface PomodoroIndicatorProps {
  currentCycle: number; // 1 to 4
  totalCycles?: number;
}

export const PomodoroIndicator: React.FC<PomodoroIndicatorProps> = ({
  currentCycle,
  totalCycles = 4,
}) => {
  return (
    <div className="flex flex-col items-center gap-2 my-4">
      <div className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
        <span>🍅 POMODORO {currentCycle} / {totalCycles}</span>
      </div>

      {/* Visual Dot/Tomato Cycle Indicators */}
      <div className="flex items-center gap-3">
        {Array.from({ length: totalCycles }).map((_, idx) => {
          const isCompleted = idx < currentCycle - 1;
          const isCurrent = idx === currentCycle - 1;

          return (
            <div
              key={idx}
              className={`w-8 h-8 font-mono text-sm font-extrabold border-3 border-[var(--border-color)] flex items-center justify-center transition-all ${
                isCompleted
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)]'
                  : isCurrent
                  ? 'bg-[var(--accent-tertiary)] text-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] scale-110'
                  : 'bg-[var(--card-bg)] text-[var(--text-primary)] opacity-40'
              }`}
              title={`Cycle ${idx + 1}`}
            >
              {isCompleted ? '🍅' : isCurrent ? '🍅' : '○'}
            </div>
          );
        })}
      </div>
    </div>
  );
};
