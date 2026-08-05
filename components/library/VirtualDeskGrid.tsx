'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { BookOpen, User, CheckCircle2, ShieldAlert } from 'lucide-react';

export const VirtualDeskGrid: React.FC = () => {
  const { assignedDeskId, assignDesk, isPrivatePresence, togglePrivatePresence, username } = useAppStore();

  const totalDesks = 24;
  const desks = Array.from({ length: totalDesks }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-6xl mx-auto my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[var(--border-color)] pb-4 mb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-[var(--accent-primary)]" />
              <span>VIRTUAL DIGITAL LIBRARY DESKS</span>
            </h2>
            <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-500 text-black border border-[var(--border-color)]">
              🟡 BETA
            </span>
          </div>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Select an available desk seat for your quiet focus session.
          </p>
        </div>

        {/* Presence Toggle */}
        <button
          onClick={togglePrivatePresence}
          className={`px-4 py-2 border-3 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-2 transition-all ${
            isPrivatePresence
              ? 'bg-amber-500 text-black'
              : 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
          }`}
        >
          <span>Presence: {isPrivatePresence ? 'Private / Invisible' : 'Public Desk'}</span>
        </button>
      </div>

      {/* 24 Library Desk Seat Map */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-6">
        {desks.map((deskId) => {
          const isMyDesk = assignedDeskId === deskId;

          return (
            <button
              key={deskId}
              onClick={() => assignDesk(isMyDesk ? null : deskId)}
              className={`p-4 border-3 border-[var(--border-color)] flex flex-col items-center justify-center text-center transition-all ${
                isMyDesk
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[4px_4px_0px_var(--border-color)] scale-105'
                  : 'bg-[var(--bg-primary)] hover:bg-[var(--accent-tertiary)] shadow-[2px_2px_0px_var(--border-color)]'
              }`}
            >
              <span className="font-anton text-2xl uppercase mb-1">
                DESK {deskId}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase">
                {isMyDesk ? `@${username} (You)` : 'AVAILABLE'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desk Status Legend */}
      <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between font-mono text-xs font-bold uppercase gap-2">
        <span className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>CURRENT SEAT: {assignedDeskId ? `DESK ${assignedDeskId}` : 'UNASSIGNED'}</span>
        </span>
        <span className="text-[10px] opacity-75">
          Zero simulated desk counts. Pick any seat to focus.
        </span>
      </div>

    </div>
  );
};
