'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Clock, Flame, CheckCircle, BarChart, Zap, Trophy } from 'lucide-react';

export const StatsOverview: React.FC = () => {
  const { focusHistory, completedSessions } = useAppStore();

  const totalMinutes = focusHistory.reduce((acc, h) => acc + h.durationMinutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const totalLogs = focusHistory.length;
  const avgSession = totalLogs > 0 ? Math.round(totalMinutes / totalLogs) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      
      {/* Total Focus Hours */}
      <div className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Total Focus Time
          </span>
          <Clock className="w-6 h-6 text-[var(--accent-primary)]" />
        </div>
        <div className="font-bebas text-5xl text-[var(--text-primary)] font-bold">
          {totalHours} <span className="text-xl">HRS</span>
        </div>
        <span className="font-mono text-[10px] uppercase font-bold text-[var(--accent-primary)] mt-1">
          {totalMinutes} Total Minutes Accumulated
        </span>
      </div>

      {/* Sessions Completed */}
      <div className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Completed Sessions
          </span>
          <CheckCircle className="w-6 h-6 text-[var(--accent-secondary)]" />
        </div>
        <div className="font-bebas text-5xl text-[var(--text-primary)] font-bold">
          {completedSessions} <span className="text-xl">CYCLES</span>
        </div>
        <span className="font-mono text-[10px] uppercase font-bold text-[var(--accent-secondary)] mt-1">
          {completedSessions * 25} Standard Focus Units
        </span>
      </div>

      {/* Focus Streak */}
      <div className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Daily Focus Streak
          </span>
          <Flame className="w-6 h-6 text-amber-500 fill-amber-500" />
        </div>
        <div className="font-bebas text-5xl text-[var(--text-primary)] font-bold">
          {totalLogs > 0 ? '5' : '0'} <span className="text-xl">DAYS</span>
        </div>
        <span className="font-mono text-[10px] uppercase font-bold text-amber-600 mt-1">
          Active Kinetic Streak
        </span>
      </div>

      {/* Average Session Length */}
      <div className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Avg Session Duration
          </span>
          <Zap className="w-6 h-6 text-[var(--accent-tertiary)]" />
        </div>
        <div className="font-bebas text-5xl text-[var(--text-primary)] font-bold">
          {avgSession} <span className="text-xl">MINS</span>
        </div>
        <span className="font-mono text-[10px] uppercase font-bold text-[var(--accent-tertiary)] mt-1">
          Optimal Focus Span
        </span>
      </div>

    </div>
  );
};
