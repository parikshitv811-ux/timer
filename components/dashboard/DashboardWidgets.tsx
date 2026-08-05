'use client';

import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Users, Activity, Bot, ArrowRight, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';

export const DashboardWidgets: React.FC = () => {
  const { friendActivity, friends } = useAppStore();

  return (
    <div className="w-full max-w-7xl mx-auto my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* 1. Authentic Public Rooms Card */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b-3 border-[var(--border-color)] pb-3 mb-4">
            <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span>COWORKING ROOMS</span>
            </span>
            <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-500 text-black border border-[var(--border-color)]">
              🟡 BETA
            </span>
          </div>

          <h3 className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)] mb-2">
            JOIN PUBLIC STUDY LOBBY
          </h3>
          <p className="font-mono text-xs opacity-80 mb-4 uppercase">
            Focus alongside real students, programmers, and creators in virtual rooms.
          </p>
        </div>

        <Link
          href="/rooms"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
        >
          <span>BROWSE ROOMS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 2. Authentic Friend Activity Card */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b-3 border-[var(--border-color)] pb-3 mb-4">
            <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              <span>FRIEND ACTIVITY</span>
            </span>
            <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-500 text-black border border-[var(--border-color)]">
              🟡 BETA
            </span>
          </div>

          {friendActivity.length === 0 ? (
            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-center my-2">
              <UserPlus className="w-6 h-6 text-[var(--accent-primary)] mx-auto mb-2" />
              <span className="font-mono text-xs font-bold uppercase block text-[var(--text-primary)]">
                NO FRIEND ACTIVITY YET
              </span>
              <p className="font-mono text-[10px] opacity-75 uppercase mt-1">
                Add friends using their unique @username to view real session updates.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {friendActivity.map((act) => (
                <div key={act.id} className="p-2 bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono text-xs font-bold">
                  {act.friendName} {act.action}
                </div>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/friends"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center justify-center gap-2"
        >
          <span>FIND FRIENDS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 3. Authentic AI Focus Coach Status */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b-3 border-[var(--border-color)] pb-3 mb-4">
            <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] flex items-center gap-1.5">
              <Bot className="w-4 h-4" />
              <span>AI FOCUS COACH</span>
            </span>
            <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-500 text-black border border-[var(--border-color)]">
              🟡 BETA
            </span>
          </div>

          <h3 className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)] mb-2">
            ANALYTICAL PRODUCTIVITY INSIGHTS
          </h3>
          <p className="font-mono text-xs opacity-80 mb-4 uppercase">
            Receive algorithmic focus optimization tips based on your local session history.
          </p>
        </div>

        <Link
          href="/coach"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center justify-center gap-2"
        >
          <span>OPEN AI COACH</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
};
