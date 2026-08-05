'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Play, Pause, RotateCcw, Minimize2, Sparkles } from 'lucide-react';
import { CircularProgressRing } from './CircularProgressRing';

export const FullscreenFocusMode: React.FC = () => {
  const {
    isFullscreen,
    setFullscreen,
    timeRemaining,
    initialDuration,
    pomodoroState,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
  } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setFullscreen(false);
      }
      if (e.key === 'f' || e.key === 'F') {
        if (!['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
          setFullscreen(!isFullscreen);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, setFullscreen]);

  if (!isFullscreen) return null;

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const hours = Math.floor(minutes / 60);
  const displayMinutes = minutes % 60;

  const timeString =
    hours > 0
      ? `${String(hours).padStart(2, '0')}:${String(displayMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercentage = Math.min(100, Math.max(0, ((initialDuration - timeRemaining) / initialDuration) * 100));

  return (
    <div className="fixed inset-0 z-[9999] bg-[var(--bg-primary)] flex flex-col items-center justify-between p-6 sm:p-12 overflow-hidden animate-in fade-in duration-200">
      
      {/* Top Bar */}
      <div className="w-full max-w-6xl flex justify-between items-center border-b-4 border-[var(--border-color)] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[var(--accent-primary)] border-2 border-[var(--border-color)] flex items-center justify-center font-anton text-lg text-[var(--bg-primary)]">
            CF
          </div>
          <span className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)]">
            CINEMATIC FOCUS MODE
          </span>
        </div>
        <button
          onClick={() => setFullscreen(false)}
          className="px-4 py-2 border-3 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2"
        >
          <Minimize2 className="w-4 h-4" />
          <span>EXIT FULLSCREEN (ESC)</span>
        </button>
      </div>

      {/* Main Focal Display */}
      <div className="flex flex-col items-center justify-center my-auto">
        <CircularProgressRing
          progressPercentage={progressPercentage}
          timeString={timeString}
          modeLabel={pomodoroState === 'FOCUS' ? 'DEEP CONCENTRATION' : 'REST INTERVAL'}
          isRunning={isRunning}
        />

        {/* Huge Kinetic Display */}
        <div className="font-anton text-7xl sm:text-9xl tracking-tighter text-[var(--accent-primary)] my-4 uppercase select-none drop-shadow-[8px_8px_0px_var(--border-color)]">
          {timeString}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className="px-8 py-4 border-4 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] font-anton text-2xl uppercase tracking-wider flex items-center gap-2"
        >
          {isRunning ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
          <span>{isRunning ? 'PAUSE' : 'RESUME'}</span>
        </button>
        <button
          onClick={resetTimer}
          className="p-4 border-4 border-[var(--border-color)] bg-[var(--card-bg)] shadow-[6px_6px_0px_var(--border-color)] font-mono text-xs font-bold uppercase"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
};
