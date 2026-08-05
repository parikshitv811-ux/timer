'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Trophy, Medal, Flame, Clock, Award, Filter } from 'lucide-react';

interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  hoursFocused: string;
  pomodorosCount: number;
  streak: number;
  badge: string;
}

export default function LeaderboardPage() {
  const { theme, username } = useAppStore();
  const [timeframe, setTimeframe] = useState<'TODAY' | 'WEEK' | 'MONTH' | 'FRIENDS'>('TODAY');
  const [sortBy, setSortBy] = useState<'HOURS' | 'POMODOROS' | 'STREAK'>('HOURS');

  const leaderboardData: LeaderboardUser[] = [
    { rank: 1, name: 'Alex M.', avatar: '👩‍🎨', hoursFocused: '8h 20m', pomodorosCount: 18, streak: 45, badge: '🥇 CHAMPION' },
    { rank: 2, name: 'Priya R.', avatar: '👩‍💻', hoursFocused: '6h 45m', pomodorosCount: 15, streak: 28, badge: '🥈 VANGUARD' },
    { rank: 3, name: 'John D.', avatar: '👨‍🎓', hoursFocused: '5h 30m', pomodorosCount: 12, streak: 19, badge: '🥉 DYNAMO' },
    { rank: 4, name: `${username} (You)`, avatar: '👤', hoursFocused: '4h 15m', pomodorosCount: 9, streak: 12, badge: 'TOP 5%' },
    { rank: 5, name: 'Sarah K.', avatar: '📚', hoursFocused: '3h 50m', pomodorosCount: 8, streak: 30, badge: 'SCHOLAR' },
    { rank: 6, name: 'Kenji T.', avatar: '👨‍🔬', hoursFocused: '3h 10m', pomodorosCount: 7, streak: 14, badge: 'ARCHITECT' },
  ];

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
            <Trophy className="w-10 h-10" />
            <span>GLOBAL & FRIENDS LEADERBOARD</span>
          </h1>
          <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
            Compete on daily, weekly, and monthly focus output across the global ChronoForm ecosystem.
          </p>
        </div>

        {/* Top Podiums (Rank 1, 2, 3) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {leaderboardData.slice(0, 3).map((user) => (
            <div
              key={user.rank}
              className={`p-6 border-4 border-[var(--border-color)] flex flex-col items-center justify-between text-center ${
                user.rank === 1
                  ? 'bg-[var(--accent-tertiary)] shadow-[8px_8px_0px_var(--border-color)] -translate-y-2'
                  : 'bg-[var(--card-bg)] shadow-[4px_4px_0px_var(--border-color)]'
              }`}
            >
              <span className="font-anton text-3xl mb-1">{user.badge.split(' ')[0]}</span>
              <div className="w-16 h-16 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] font-bold text-3xl flex items-center justify-center mb-2">
                {user.avatar}
              </div>
              <h3 className="font-bebas text-2xl tracking-wider uppercase text-[var(--text-primary)]">
                {user.name}
              </h3>
              <div className="font-mono text-sm font-extrabold text-[var(--accent-primary)] my-1">
                {user.hoursFocused} • 🍅 {user.pomodorosCount}
              </div>
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-current bg-[var(--bg-primary)]">
                🔥 {user.streak} Day Streak
              </span>
            </div>
          ))}
        </div>

        {/* Filters Bar */}
        <div className="p-4 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          
          {/* Timeframe Filter */}
          <div className="flex gap-2">
            {(['TODAY', 'WEEK', 'MONTH', 'FRIENDS'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)] transition-all ${
                  timeframe === tf
                    ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                    : 'bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Sort By Filter */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
            <span>Sort By:</span>
            {(['HOURS', 'POMODOROS', 'STREAK'] as const).map((sb) => (
              <button
                key={sb}
                onClick={() => setSortBy(sb)}
                className={`px-2.5 py-1 border border-[var(--border-color)] ${
                  sortBy === sb ? 'bg-[var(--border-color)] text-[var(--bg-primary)]' : 'bg-[var(--bg-primary)]'
                }`}
              >
                {sb}
              </button>
            ))}
          </div>

        </div>

        {/* Rankings Table */}
        <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-2 border-[var(--border-color)]">
              <thead>
                <tr className="bg-[var(--accent-primary)] text-[var(--bg-primary)] border-b-2 border-[var(--border-color)] uppercase">
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Rank</th>
                  <th className="p-3 border-r-2 border-[var(--border-color)]">User</th>
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Hours Focused</th>
                  <th className="p-3 border-r-2 border-[var(--border-color)]">Pomodoros</th>
                  <th className="p-3">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[var(--border-color)]">
                {leaderboardData.map((row) => (
                  <tr
                    key={row.rank}
                    className={`transition-colors ${
                      row.name.includes('(You)')
                        ? 'bg-[var(--accent-tertiary)] font-bold'
                        : 'bg-[var(--bg-primary)] hover:bg-[var(--card-bg)]'
                    }`}
                  >
                    <td className="p-3 border-r-2 border-[var(--border-color)] font-extrabold text-sm">
                      #{row.rank}
                    </td>
                    <td className="p-3 border-r-2 border-[var(--border-color)] font-bold flex items-center gap-2">
                      <span>{row.avatar}</span>
                      <span className="uppercase">{row.name}</span>
                    </td>
                    <td className="p-3 border-r-2 border-[var(--border-color)] font-extrabold text-[var(--accent-primary)]">
                      {row.hoursFocused}
                    </td>
                    <td className="p-3 border-r-2 border-[var(--border-color)] font-bold">
                      🍅 {row.pomodorosCount}
                    </td>
                    <td className="p-3 font-bold text-amber-600">
                      🔥 {row.streak} Days
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
