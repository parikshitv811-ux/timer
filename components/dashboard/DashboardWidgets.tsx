'use client';

import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Users, Users as RoomIcon, Award, Bot, ArrowRight, Play, CheckCircle } from 'lucide-react';

export const DashboardWidgets: React.FC = () => {
  const { friendActivity, aiRecommendation } = useAppStore();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-8">
      
      {/* 1. Recommended Public Focus Room Widget */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <RoomIcon className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>RECOMMENDED FOCUS ROOM</span>
            </h3>
            <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)]">
              LIVE
            </span>
          </div>

          <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] mb-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-anton text-2xl uppercase tracking-wider text-[var(--accent-primary)]">
                CODING ROOM
              </h4>
              <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border border-current">
                124 FOCUSING
              </span>
            </div>
            <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 mb-3">
              Deep work library for developers and software engineers.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              <span className="w-3 h-3 bg-emerald-500 rounded-none border border-[var(--border-color)] animate-ping" />
              <span>SHARED TIMER: 25:00</span>
            </div>
          </div>
        </div>

        <Link
          href="/rooms"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
        >
          <span>JOIN ROOM NOW</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* 2. Friend Activity Feed Widget */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <Users className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>LIVE FRIEND ACTIVITY</span>
            </h3>
            <Link href="/friends" className="font-mono text-xs font-bold uppercase hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {friendActivity.slice(0, 3).map((act) => (
              <div
                key={act.id}
                className="p-3 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] flex items-center gap-3 shadow-[2px_2px_0px_var(--border-color)]"
              >
                <div className="w-8 h-8 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold text-lg flex items-center justify-center shrink-0">
                  {act.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] block truncate">
                    {act.friendName}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--accent-primary)] font-bold block truncate">
                    {act.action}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-[var(--text-primary)] opacity-60 font-bold shrink-0">
                  {act.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Link
          href="/friends"
          className="w-full mt-4 py-2.5 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_var(--border-color)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] text-center block"
        >
          FIND & ADD FRIENDS
        </Link>
      </div>

      {/* 3. AI Focus Coach Insight Widget */}
      <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <Bot className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>AI FOCUS COACH INSIGHT</span>
            </h3>
            <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--accent-tertiary)]">
              DAILY REPORT
            </span>
          </div>

          <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] mb-4">
            <span className="font-mono text-[10px] font-extrabold uppercase text-[var(--accent-primary)] block mb-1">
              TODAY'S AI RECOMMENDATION
            </span>
            <p className="font-mono text-xs font-bold uppercase leading-relaxed text-[var(--text-primary)]">
              "{aiRecommendation}"
            </p>
          </div>
        </div>

        <Link
          href="/coach"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--accent-secondary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-primary)] flex items-center justify-center gap-2"
        >
          <Bot className="w-5 h-5" />
          <span>OPEN AI FOCUS COACH</span>
        </Link>
      </div>

    </div>
  );
};
