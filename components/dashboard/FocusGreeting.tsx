'use client';

import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Flame, Play, Clock, Sparkles } from 'lucide-react';

export const FocusGreeting: React.FC = () => {
  const { username, streakDays, dailyGoalPomodoros, pomodorosCompletedToday, weeklyFocusHours } = useAppStore();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'GOOD MORNING';
    if (hour < 18) return 'GOOD AFTERNOON';
    return 'GOOD EVENING';
  };

  const formattedHours = `${Math.floor(weeklyFocusHours)}:${String(Math.round((weeklyFocusHours % 1) * 60)).padStart(2, '0')}`;

  return (
    <div className="w-full mb-8 p-6 sm:p-10 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[10px_10px_0px_var(--border-color)] relative overflow-hidden">
      
      {/* Background diagonal stripe design */}
      <div className="absolute right-0 top-0 w-80 h-full bg-diagonal-stripes bg-stripes opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-4xl">
        {/* User Greeting */}
        <span className="font-mono text-xs uppercase font-extrabold tracking-widest px-2 py-0.5 bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-current inline-block mb-3">
          [{getGreeting()}, {username.toUpperCase()}]
        </span>

        <h1 className="font-anton text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-none mb-6 drop-shadow-[4px_4px_0px_var(--border-color)]">
          YOUR VIRTUAL FOCUS WORLD IS ONLINE.
        </h1>

        {/* Goal & Streak Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          
          {/* Today's Goal */}
          <div className="p-4 bg-[var(--bg-primary)] text-[var(--text-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[var(--accent-primary)] block mb-1">
              TODAY'S FOCUS GOAL
            </span>
            <div className="font-bebas text-3xl sm:text-4xl font-bold leading-none flex items-center gap-2">
              <span>🍅 {pomodorosCompletedToday} / {dailyGoalPomodoros}</span>
              <span className="text-sm font-mono opacity-80 font-normal">POMODOROS</span>
            </div>
          </div>

          {/* Focused Time */}
          <div className="p-4 bg-[var(--bg-primary)] text-[var(--text-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[var(--accent-primary)] block mb-1">
              WEEKLY FOCUS TIME
            </span>
            <div className="font-bebas text-3xl sm:text-4xl font-bold leading-none flex items-center gap-2">
              <Clock className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>{formattedHours} HOURS</span>
            </div>
          </div>

          {/* Current Streak */}
          <div className="p-4 bg-[var(--bg-primary)] text-[var(--text-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-amber-600 block mb-1">
              CURRENT STREAK
            </span>
            <div className="font-bebas text-3xl sm:text-4xl font-bold leading-none flex items-center gap-2 text-amber-600">
              <Flame className="w-6 h-6 fill-amber-500" />
              <span>🔥 {streakDays} DAYS</span>
            </div>
          </div>

        </div>

        {/* Primary CTA */}
        <Link
          href="/timer"
          className="inline-flex items-center gap-3 px-8 py-4 border-4 border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)] font-anton text-2xl uppercase tracking-wider shadow-[6px_6px_0px_var(--border-color)] active:translate-x-1 active:translate-y-1 transition-all"
        >
          <Play className="w-7 h-7 fill-current text-[var(--accent-primary)]" />
          <span>[ START FOCUS SESSION ]</span>
        </Link>
      </div>

    </div>
  );
};
