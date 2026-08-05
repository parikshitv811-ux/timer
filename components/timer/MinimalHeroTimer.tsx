'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Palette, Sparkles, Target, CheckCircle2 } from 'lucide-react';
import { CircularProgressRing } from './CircularProgressRing';

export const MinimalHeroTimer: React.FC = () => {
  const {
    timeRemaining,
    initialDuration,
    pomodoroState,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    tickTimer,
    isMuted,
    toggleMute,
    setFullscreen,
    theme,
    setTheme,
    tasks,
    activeTaskId,
  } = useAppStore();

  // Timer Tick Interval Effect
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

  // Document Title Countdown Effect
  useEffect(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const modeLabel = pomodoroState === 'FOCUS' ? 'Focus Session' : 'Rest Break';
    document.title = `(${formatted}) ${modeLabel} — ChronoForm`;
  }, [timeRemaining, pomodoroState]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const hours = Math.floor(minutes / 60);
  const displayMinutes = minutes % 60;

  const timeString =
    hours > 0
      ? `${String(hours).padStart(2, '0')}:${String(displayMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercentage = Math.min(100, Math.max(0, ((initialDuration - timeRemaining) / initialDuration) * 100));

  const activeTask = tasks.find((t) => t.id === activeTaskId);

  const cycleThemes: (typeof theme)[] = ['constructivism', 'retro70s', 'brutalist', 'swiss', 'paperPoster', 'minimalDark'];
  const handleCycleTheme = () => {
    const nextIdx = (cycleThemes.indexOf(theme) + 1) % cycleThemes.length;
    setTheme(cycleThemes[nextIdx]);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center text-center my-4">
      
      {/* Brand Title */}
      <h1 className="font-anton text-5xl sm:text-7xl uppercase tracking-wider text-[var(--text-primary)] mb-2">
        CHRONOFORM
      </h1>

      <span className="font-mono text-xs font-extrabold uppercase px-3 py-1 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] mb-8">
        {pomodoroState === 'FOCUS' ? 'FOCUS SESSION' : 'REST BREAK'}
      </span>

      {/* Large Circular Kinetic Timer Dial */}
      <CircularProgressRing
        progressPercentage={progressPercentage}
        timeString={timeString}
        modeLabel={pomodoroState === 'FOCUS' ? 'DEEP CONCENTRATION' : 'REST INTERVAL'}
        isRunning={isRunning}
      />

      {/* Primary Kinetic Controls: START / PAUSE / RESET */}
      <div className="flex items-center gap-4 my-8">
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className="px-8 py-4 border-4 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] font-anton text-2xl uppercase tracking-wider flex items-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
        >
          {isRunning ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
          <span>{isRunning ? 'PAUSE' : 'START'}</span>
        </button>

        <button
          onClick={resetTimer}
          className="px-6 py-4 border-4 border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] shadow-[6px_6px_0px_var(--border-color)] hover:bg-[var(--accent-tertiary)] font-mono text-sm font-extrabold uppercase flex items-center gap-2 transition-all"
          title="Reset Timer Session"
        >
          <RotateCcw className="w-5 h-5" />
          <span>RESET</span>
        </button>
      </div>

      {/* Current Task Label */}
      <div className="mb-6 px-4 py-2 bg-[var(--card-bg)] border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-2 font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
        <Target className="w-4 h-4 text-[var(--accent-primary)]" />
        <span>CURRENT TASK: {activeTask ? activeTask.title : 'Deep Work'}</span>
      </div>

      {/* Small Quick Control Bar: Sound 🔊, Theme 🎨, Fullscreen ⛶ */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMute}
          className={`px-4 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 transition-all ${
            isMuted ? 'bg-red-600 text-white' : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'
          }`}
          title="Sound Toggle"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>Sound 🔊</span>
        </button>

        <button
          onClick={handleCycleTheme}
          className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
          title="Theme Selector"
        >
          <Palette className="w-4 h-4" />
          <span>Theme 🎨</span>
        </button>

        <button
          onClick={() => setFullscreen(true)}
          className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
          title="Fullscreen Focus Mode"
        >
          <Maximize className="w-4 h-4" />
          <span>Fullscreen ⛶</span>
        </button>
      </div>

    </div>
  );
};
