'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { StatsOverview } from '@/components/analytics/StatsOverview';
import { HeatmapCalendar } from '@/components/analytics/HeatmapCalendar';
import { AchievementGrid } from '@/components/analytics/AchievementGrid';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { BarChart3, Trash2, Clock } from 'lucide-react';

export default function AnalyticsPage() {
  const { theme, focusHistory, clearHistory } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-6">
          <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
            <BarChart3 className="w-10 h-10" />
            <span>KINETIC FOCUS ANALYTICS</span>
          </h1>
          <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
            Quantitative measurement of your productivity machine output.
          </p>
        </div>

        {/* Core Stats Overview */}
        <StatsOverview />

        {/* 180-Day Heatmap Matrix */}
        <HeatmapCalendar />

        {/* Achievement Industrial Badges */}
        <AchievementGrid />

        {/* Detailed Session Logs Table */}
        <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] my-8">
          <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <Clock className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>DETAILED FOCUS SESSION LOGS</span>
            </h3>
            {focusHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-3 py-1 border-2 border-[var(--border-color)] bg-red-600 text-white font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-2 border-[var(--border-color)]">
              <thead>
                <tr className="bg-[var(--accent-primary)] text-[var(--bg-primary)] border-b-2 border-[var(--border-color)] uppercase">
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Timestamp</th>
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Duration</th>
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Mode</th>
                  <th className="p-3">Linked Task</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[var(--border-color)]">
                {focusHistory.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center font-mono uppercase opacity-70">
                      No completed focus sessions recorded yet. Start your first session on the timer!
                    </td>
                  </tr>
                ) : (
                  focusHistory.map((log) => (
                    <tr key={log.id} className="bg-[var(--bg-primary)] hover:bg-[var(--card-bg)]">
                      <td className="p-3 border-r-2 border-[var(--border-color)] font-bold">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="p-3 border-r-2 border-[var(--border-color)] font-bold">
                        {log.durationMinutes} minutes
                      </td>
                      <td className="p-3 border-r-2 border-[var(--border-color)] uppercase font-bold text-[var(--accent-primary)]">
                        {log.mode}
                      </td>
                      <td className="p-3 font-bold uppercase">
                        {log.taskTitle || '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
