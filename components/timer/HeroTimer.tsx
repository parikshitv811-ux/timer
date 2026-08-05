'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { CircularProgressRing } from './CircularProgressRing';
import { TIMER_PRESETS } from '@/lib/presets';
import { Sparkles, CheckCircle, Target } from 'lucide-react';

export const HeroTimer: React.FC = () => {
  const {
    timeRemaining,
    initialDuration,
    pomodoroState,
    isRunning,
    completedSessions,
    activePresetId,
    tasks,
    activeTaskId,
    tickTimer,
  } = useAppStore();

  // Ticking effect interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, tickTimer]);

  // Document title countdown update
  useEffect(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const preset = TIMER_PRESETS.find((p) => p.id === activePresetId);
    const modeLabel = pomodoroState === 'FOCUS' ? preset?.name || 'Deep Work' : 'Break';
    document.title = `(${formatted}) ${modeLabel} — ChronoForm`;
  }, [timeRemaining, pomodoroState, activePresetId]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const hours = Math.floor(minutes / 60);
  const displayMinutes = minutes % 60;

  const timeString =
    hours > 0
      ? `${String(hours).padStart(2, '0')}:${String(displayMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercentage = Math.min(100, Math.max(0, ((initialDuration - timeRemaining) / initialDuration) * 100));

  const activePreset = TIMER_PRESETS.find((p) => p.id === activePresetId);
  const activeTask = tasks.find((t) => t.id === activeTaskId);

  return (
    <div className="w-full flex flex-col items-center justify-center py-4">
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
        <div className="px-4 py-1 bg-[var(--accent-primary)] text-[var(--bg-primary)] font-bebas text-lg tracking-wider border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5 uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Preset: {activePreset?.name || 'Custom Mode'}</span>
        </div>
        <div className="px-4 py-1 bg-[var(--card-bg)] text-[var(--text-primary)] font-mono text-xs font-bold border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5 uppercase">
          <Target className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Completed: {completedSessions} Cycles</span>
        </div>
      </div>

      {/* Active Linked Task Badge */}
      {activeTask && (
        <div className="mb-4 px-4 py-1.5 bg-[var(--accent-tertiary)] text-[var(--border-color)] font-mono text-xs font-extrabold uppercase border-2 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>Focus Task: {activeTask.title} ({activeTask.completedPomodoros}/{activeTask.estimatedPomodoros} 🍅)</span>
        </div>
      )}

      {/* Circular Progress Ring with Center Time Display */}
      <CircularProgressRing
        progressPercentage={progressPercentage}
        timeString={timeString}
        modeLabel={pomodoroState === 'FOCUS' ? 'WORK FOCUS' : 'REST BREAK'}
        isRunning={isRunning}
      />

      {/* Brutalist Linear Progress Bar */}
      <div className="w-full max-w-md my-4">
        <div className="flex justify-between items-center font-mono text-xs uppercase font-extrabold mb-1">
          <span>PROGRESS</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full h-6 bg-[var(--card-bg)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] p-0.5 relative overflow-hidden">
          <div
            className="h-full bg-[var(--accent-primary)] transition-all duration-300 relative"
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="absolute inset-0 bg-diagonal-stripes bg-stripes opacity-20" />
          </div>
        </div>
      </div>
    </div>
  );
};
