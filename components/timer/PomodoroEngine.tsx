'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { HeroTimer } from './HeroTimer';
import { TimerControls } from './TimerControls';
import { PresetSelector } from './PresetSelector';
import { PomodoroIndicator } from './PomodoroIndicator';

export const PomodoroEngine: React.FC = () => {
  const { pomodoroState, cycleCount } = useAppStore();

  return (
    <div className="w-full flex flex-col items-center justify-center py-4">
      {/* Active State Banner */}
      <div className="px-6 py-2 bg-[var(--border-color)] text-[var(--bg-primary)] font-mono text-sm font-extrabold uppercase tracking-widest border-2 border-[var(--border-color)] shadow-[4px_4px_0px_var(--accent-primary)] mb-2">
        STATE: [{pomodoroState}]
      </div>

      {/* 🍅 🍅 ○ ○ Cycle Progress Indicators */}
      <PomodoroIndicator currentCycle={cycleCount} totalCycles={4} />

      {/* Core Hero Timer */}
      <HeroTimer />

      {/* Tactile Timer Controls */}
      <TimerControls />

      {/* Preset Selector */}
      <PresetSelector />
    </div>
  );
};
