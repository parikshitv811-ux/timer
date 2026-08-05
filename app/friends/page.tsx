'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Users, UserPlus, Flame, CheckCircle, Search, Sparkles } from 'lucide-react';

export default function FriendsPage() {
  const { theme, friends, friendActivity } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
              <Users className="w-10 h-10" />
              <span>FRIENDS & FOCUS SOCIAL NETWORK</span>
            </h1>
            <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
              Build focus habits with your study groups and friends.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Friends List & Search */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search / Add Friend Box */}
            <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]">
              <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-3 flex items-center gap-2">
                <UserPlus className="w-6 h-6 text-[var(--accent-primary)]" />
                <span>FIND & FOLLOW FRIENDS</span>
              </h3>

              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
                  <Search className="w-4 h-4 text-[var(--accent-primary)]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by username or email (e.g. Rahul)..."
                    className="w-full bg-transparent font-mono text-xs text-[var(--text-primary)] outline-none font-bold uppercase"
                  />
                </div>
                <button
                  onClick={() => alert(`Friend invite sent to search term: ${searchQuery}`)}
                  className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent-secondary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)]"
                >
                  Add Friend
                </button>
              </div>
            </div>

            {/* My Friends List */}
            <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]">
              <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-4 border-b-4 border-[var(--border-color)] pb-3">
                MY FRIENDS ({friends.length})
              </h3>

              <div className="space-y-3">
                {friends.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[var(--card-bg)] border-2 border-[var(--border-color)] font-bold text-xl flex items-center justify-center">
                        {f.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-mono text-sm font-bold uppercase text-[var(--text-primary)]">
                            {f.name}
                          </h4>
                          {f.isOnline && (
                            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-none border border-[var(--border-color)]" title="Online" />
                          )}
                        </div>
                        <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                          🍅 {f.pomodorosToday} Pomodoros Completed Today
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`Invited ${f.name} to join your Pomodoro session!`)}
                      className="px-3 py-1.5 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)]"
                    >
                      Invite To Session
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Live Friend Activity Feed */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] h-fit">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-4 border-b-4 border-[var(--border-color)] pb-3">
              FRIEND ACTIVITY FEED
            </h3>

            <div className="space-y-4">
              {friendActivity.map((act) => (
                <div key={act.id} className="p-3 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)]">
                      {act.avatar} {act.friendName}
                    </span>
                    <span className="font-mono text-[9px] opacity-60 font-bold">{act.timestamp}</span>
                  </div>
                  <p className="font-mono text-xs text-[var(--text-primary)] font-bold">
                    {act.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
