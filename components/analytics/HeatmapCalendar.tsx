'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Calendar } from 'lucide-react';

export const HeatmapCalendar: React.FC = () => {
  const { focusHistory } = useAppStore();

  // Generate 365 days dates up to today
  const today = new Date();
  const days: { dateStr: string; minutes: number }[] = [];

  // Group focus history by date YYYY-MM-DD
  const focusByDate: Record<string, number> = {};
  focusHistory.forEach((h) => {
    const d = h.timestamp.split('T')[0];
    focusByDate[d] = (focusByDate[d] || 0) + h.durationMinutes;
  });

  for (let i = 180; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    days.push({
      dateStr,
      minutes: focusByDate[dateStr] || 0,
    });
  }

  const getIntensityClass = (mins: number) => {
    if (mins === 0) return 'bg-[var(--card-bg)] border-[var(--border-color)] opacity-40';
    if (mins < 30) return 'bg-[var(--accent-tertiary)] border-[var(--border-color)]';
    if (mins < 90) return 'bg-[var(--accent-secondary)] text-[var(--bg-primary)] border-[var(--border-color)]';
    return 'bg-[var(--accent-primary)] text-[var(--bg-primary)] border-[var(--border-color)]';
  };

  return (
    <div className="w-full p-6 bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] my-6">
      
      <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
        <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
          <Calendar className="w-6 h-6 text-[var(--accent-primary)]" />
          <span>CONSTRUCTIVIST 180-DAY FOCUS HEATMAP</span>
        </h3>
        <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
          Total Logs: {focusHistory.length}
        </span>
      </div>

      {/* Grid of days */}
      <div className="overflow-x-auto pb-2">
        <div className="grid grid-rows-7 grid-flow-col gap-1.5 min-w-[650px]">
          {days.map((day) => (
            <div
              key={day.dateStr}
              title={`${day.dateStr}: ${day.minutes} mins of focus`}
              className={`w-3.5 h-3.5 border ${getIntensityClass(
                day.minutes
              )} transition-transform hover:scale-125 cursor-pointer`}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-3 font-mono text-[10px] font-bold uppercase text-[var(--text-primary)]">
        <span>Less</span>
        <div className="w-3 h-3 bg-[var(--card-bg)] border border-[var(--border-color)] opacity-40" />
        <div className="w-3 h-3 bg-[var(--accent-tertiary)] border border-[var(--border-color)]" />
        <div className="w-3 h-3 bg-[var(--accent-secondary)] border border-[var(--border-color)]" />
        <div className="w-3 h-3 bg-[var(--accent-primary)] border border-[var(--border-color)]" />
        <span>More Focus</span>
      </div>

    </div>
  );
};
