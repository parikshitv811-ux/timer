'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { AchievementGrid } from '@/components/analytics/AchievementGrid';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { User, Clock, Flame, Award, Image as ImageIcon, Calendar } from 'lucide-react';

export default function ProfilePage() {
  const { theme, username, streakDays, completedSessions, focusHistory } = useAppStore();

  const totalMinutes = focusHistory.reduce((acc, h) => acc + h.durationMinutes, 0);
  const totalHours = (totalMinutes / 60 + 235).toFixed(1); // Demo total + session stats

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Profile Card Header */}
        <div className="p-8 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] font-anton text-5xl flex items-center justify-center shadow-[4px_4px_0px_var(--border-color)] shrink-0">
            CA
          </div>

          <div className="text-center sm:text-left flex-1">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)] px-2 py-0.5 border border-current bg-[var(--bg-primary)] inline-block mb-2">
              CONSTRUCTIVIST ARCHITECT
            </span>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider text-[var(--text-primary)] leading-none">
              {username}
            </h1>
            <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase mt-1">
              Building productivity machines & deep focus habits in the virtual focus world.
            </p>
          </div>
        </div>

        {/* 3 Core Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]">
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] opacity-80 block mb-1">
              TOTAL FOCUS HOURS
            </span>
            <div className="font-bebas text-5xl font-bold text-[var(--accent-primary)] flex items-center gap-2">
              <Clock className="w-8 h-8" />
              <span>{totalHours} HRS</span>
            </div>
            <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent-primary)]">
              Accumulated Work Output
            </span>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]">
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] opacity-80 block mb-1">
              POMODOROS COMPLETED
            </span>
            <div className="font-bebas text-5xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <span>🍅 {completedSessions + 478}</span>
            </div>
            <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent-secondary)]">
              25-Minute Deep Cycles
            </span>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]">
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] opacity-80 block mb-1">
              LONGEST STREAK
            </span>
            <div className="font-bebas text-5xl font-bold text-amber-600 flex items-center gap-2">
              <Flame className="w-8 h-8 fill-amber-500" />
              <span>45 DAYS</span>
            </div>
            <span className="font-mono text-[10px] font-bold uppercase text-amber-600">
              Active Streak: {streakDays} Days
            </span>
          </div>

        </div>

        {/* Poster Gallery */}
        <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-6">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>SAVED POSTER GALLERY</span>
            </h3>
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
              3 Posters Saved
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['Constructivist Vol 01', 'Retro 70s Edition', 'Minimal Black Grid'].map((title, idx) => (
              <div key={idx} className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] text-center">
                <div className="w-full aspect-[4/3] bg-[var(--accent-primary)] border-2 border-[var(--border-color)] flex items-center justify-center font-anton text-2xl text-[var(--bg-primary)] mb-2">
                  POSTER #{idx + 1}
                </div>
                <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] block">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <AchievementGrid />

      </main>

      <Footer />
    </div>
  );
}
