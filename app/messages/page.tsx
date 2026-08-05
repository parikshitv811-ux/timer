'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { MessageSquare, User, Search, Play, CheckCheck } from 'lucide-react';

export default function MessagesInboxPage() {
  const { theme, friends } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Header */}
        <div className="border-b-4 border-[var(--border-color)] pb-4 mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-anton text-4xl uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-[var(--accent-primary)]" />
              <span>DIRECT MESSAGES INBOX</span>
            </h1>
            <p className="font-mono text-xs text-[var(--text-primary)] uppercase opacity-80 mt-1">
              Connect 1-on-1 with focus partners and invite friends to private Pomodoro sessions.
            </p>
          </div>
        </div>

        {/* Conversation List */}
        <div className="space-y-4">
          {friends.map((friend) => (
            <Link
              key={friend.id}
              href={`/messages/${friend.name.toLowerCase().includes('rahul') ? 'codingrahul' : 'alexdesigner'}`}
              className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex items-center justify-between hover:bg-[var(--accent-tertiary)] transition-all group block"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-[var(--accent-primary)] border-2 border-[var(--border-color)] flex items-center justify-center text-2xl">
                    {friend.avatar}
                  </div>
                  {friend.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-[var(--border-color)] rounded-full" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)]">
                      {friend.name}
                    </h3>
                    <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--bg-primary)]">
                      {friend.isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 mt-0.5 flex items-center gap-1">
                    <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                    <span>Want to do a 50 min deep focus session?</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] font-bold text-[var(--accent-primary)] uppercase">
                  12:35 PM
                </span>
                <span className="px-3 py-1.5 border-2 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] group-hover:bg-[var(--accent-secondary)]">
                  Open Chat
                </span>
              </div>
            </Link>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
}
