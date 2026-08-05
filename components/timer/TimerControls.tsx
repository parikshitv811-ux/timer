'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Play, Pause, RotateCcw, FastForward, Repeat, Maximize2, Clock, SlidersHorizontal } from 'lucide-react';
import { CustomTimerModal } from './CustomTimerModal';

export const TimerControls: React.FC = () => {
  const {
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    loopMode,
    toggleLoopMode,
    autoStartBreaks,
    toggleAutoStartBreaks,
    setFullscreen,
  } = useAppStore();

  const [isCustomModalOpen, setCustomModalOpen] = useState(false);

  return (
    <div className="w-full flex flex-col items-center justify-center gap-6 my-6">
      
      {/* Primary Giant Tactile Action Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        
        {/* Main Play / Pause Button */}
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className={`px-8 py-4 sm:px-12 sm:py-5 border-4 border-[var(--border-color)] font-anton text-2xl sm:text-4xl tracking-wider uppercase flex items-center gap-3 transition-all duration-150 active:translate-x-1 active:translate-y-1 ${
            isRunning
              ? 'bg-[var(--accent-secondary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] hover:bg-red-700'
              : 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[8px_8px_0px_var(--border-color)] hover:scale-[1.02]'
          }`}
        >
          {isRunning ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
          <span>{isRunning ? 'PAUSE MACHINE' : 'START MACHINE'}</span>
        </button>

        {/* Reset Button */}
        <button
          onClick={resetTimer}
          className="p-4 sm:p-5 border-4 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] shadow-[6px_6px_0px_var(--border-color)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center"
          title="Reset Timer (R)"
        >
          <RotateCcw className="w-6 h-6 text-[var(--text-primary)]" />
        </button>

        {/* Skip Session Button */}
        <button
          onClick={skipSession}
          className="p-4 sm:p-5 border-4 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] shadow-[6px_6px_0px_var(--border-color)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center"
          title="Skip Current Session"
        >
          <FastForward className="w-6 h-6 text-[var(--text-primary)]" />
        </button>

        {/* Fullscreen Focus Mode Button */}
        <button
          onClick={() => setFullscreen(true)}
          className="p-4 sm:p-5 border-4 border-[var(--border-color)] bg-[var(--accent-tertiary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center"
          title="Fullscreen Focus Mode (F)"
        >
          <Maximize2 className="w-6 h-6" />
        </button>

      </div>

      {/* Secondary Automation & Custom Configuration Toggles */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        
        {/* Loop Mode Toggle */}
        <button
          onClick={toggleLoopMode}
          className={`px-4 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase flex items-center gap-2 shadow-[3px_3px_0px_var(--border-color)] transition-all ${
            loopMode
              ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
              : 'bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] text-[var(--text-primary)]'
          }`}
        >
          <Repeat className="w-4 h-4" />
          <span>Loop Mode: {loopMode ? 'ON' : 'OFF'}</span>
        </button>

        {/* Auto Start Breaks Toggle */}
        <button
          onClick={toggleAutoStartBreaks}
          className={`px-4 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase flex items-center gap-2 shadow-[3px_3px_0px_var(--border-color)] transition-all ${
            autoStartBreaks
              ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
              : 'bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] text-[var(--text-primary)]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Auto Break: {autoStartBreaks ? 'AUTO' : 'MANUAL'}</span>
        </button>

        {/* Custom Duration Selector */}
        <button
          onClick={() => setCustomModalOpen(true)}
          className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-secondary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase flex items-center gap-2 shadow-[3px_3px_0px_var(--border-color)] transition-all"
        >
          <Clock className="w-4 h-4" />
          <span>Set Custom Time</span>
        </button>

      </div>

      {/* Render Custom Timer Input Modal */}
      {isCustomModalOpen && <CustomTimerModal onClose={() => setCustomModalOpen(false)} />}

    </div>
  );
};
