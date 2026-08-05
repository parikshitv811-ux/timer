'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { TIMER_PRESETS, QUICK_MINUTE_PRESETS } from '@/lib/presets';
import { Zap, Timer, BookOpen, Activity, Flame, PenTool, Book, Code, Dumbbell, Smile } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Timer,
  Zap,
  BookOpen,
  Activity,
  Flame,
  PenTool,
  Book,
  Code,
  Dumbbell,
  Smile,
};

export const PresetSelector: React.FC = () => {
  const { activePresetId, selectPreset, setCustomDuration } = useAppStore();

  return (
    <section className="w-full max-w-5xl mx-auto my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Quick Duration Buttons */}
      <div className="mb-6">
        <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-3 flex items-center gap-2">
          <span>QUICK DURATION PRESETS (MINUTES)</span>
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {QUICK_MINUTE_PRESETS.map((minutes) => (
            <button
              key={minutes}
              onClick={() => setCustomDuration(minutes)}
              className="py-2.5 border-2 border-[var(--border-color)] font-mono text-sm font-extrabold bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
            >
              {minutes}m
            </button>
          ))}
        </div>
      </div>

      {/* Mode Presets */}
      <div>
        <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-3">
          <span>CONSTRUCTIVIST WORK MODES</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TIMER_PRESETS.map((preset) => {
            const Icon = iconMap[preset.iconName] || Timer;
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => selectPreset(preset.id)}
                className={`p-4 border-3 border-[var(--border-color)] text-left flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] -translate-y-1'
                    : 'bg-[var(--bg-primary)] hover:bg-[var(--card-bg)] shadow-[3px_3px_0px_var(--border-color)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-5 h-5" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 border border-current">
                      {preset.workMinutes}/{preset.breakMinutes}m
                    </span>
                  </div>
                  <h4 className="font-bebas text-lg tracking-wide uppercase leading-tight">
                    {preset.name}
                  </h4>
                  <p className="font-mono text-[10px] opacity-80 mt-1 line-clamp-2">
                    {preset.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
};
