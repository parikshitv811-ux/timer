'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Library, User, Eye, EyeOff, CheckCircle } from 'lucide-react';

interface LibraryDesk {
  id: number;
  occupantName?: string;
  avatar?: string;
  status?: 'FOCUSING' | 'BREAK' | 'EMPTY';
}

export const VirtualDeskGrid: React.FC = () => {
  const { assignedDeskId, assignDesk, isPrivatePresence, togglePrivatePresence, username } = useAppStore();

  // 24 Virtual Library Desks
  const sampleOccupants: Record<number, { name: string; avatar: string; status: 'FOCUSING' | 'BREAK' }> = {
    1: { name: 'Priya R.', avatar: '👩‍💻', status: 'FOCUSING' },
    4: { name: 'John D.', avatar: '👨‍🎓', status: 'FOCUSING' },
    7: { name: 'Elena V.', avatar: '👩‍🎨', status: 'BREAK' },
    12: { name: 'Alex M.', avatar: '👨‍💻', status: 'FOCUSING' },
    15: { name: 'Sarah K.', avatar: '📚', status: 'FOCUSING' },
    18: { name: 'Kenji T.', avatar: '👨‍🔬', status: 'FOCUSING' },
  };

  const desks: LibraryDesk[] = Array.from({ length: 24 }).map((_, idx) => {
    const deskId = idx + 1;
    if (deskId === assignedDeskId && !isPrivatePresence) {
      return {
        id: deskId,
        occupantName: `${username} (You)`,
        avatar: '👤',
        status: 'FOCUSING',
      };
    }
    const occ = sampleOccupants[deskId];
    if (occ) {
      return {
        id: deskId,
        occupantName: occ.name,
        avatar: occ.avatar,
        status: occ.status,
      };
    }
    return { id: deskId, status: 'EMPTY' };
  });

  return (
    <div className="w-full my-6 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[var(--border-color)] pb-4 mb-6 gap-4">
        <div>
          <h2 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
            <Library className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>VIRTUAL LIBRARY DESK ARCHITECTURE</span>
          </h2>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Choose your personal study desk in the digital library.
          </p>
        </div>

        {/* Presence Visibility Toggle */}
        <button
          onClick={togglePrivatePresence}
          className={`px-4 py-2 border-3 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-2 transition-all ${
            isPrivatePresence
              ? 'bg-[var(--accent-secondary)] text-[var(--bg-primary)]'
              : 'bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)]'
          }`}
        >
          {isPrivatePresence ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>Presence: {isPrivatePresence ? 'Private / Invisible' : 'Public Desk'}</span>
        </button>
      </div>

      {/* 24-Desk Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {desks.map((desk) => {
          const isMyDesk = desk.id === assignedDeskId && !isPrivatePresence;
          const isOccupied = desk.status !== 'EMPTY';

          return (
            <div
              key={desk.id}
              onClick={() => assignDesk(isMyDesk ? null : desk.id)}
              className={`p-4 border-3 border-[var(--border-color)] flex flex-col items-center justify-between min-h-[130px] cursor-pointer transition-all ${
                isMyDesk
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] -translate-y-1'
                  : isOccupied
                  ? 'bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border-color)] hover:border-[var(--accent-primary)]'
                  : 'bg-[var(--card-bg)] text-[var(--text-primary)] opacity-60 border-dashed hover:opacity-100 hover:bg-[var(--bg-primary)]'
              }`}
            >
              <div className="flex justify-between items-center w-full border-b border-current pb-1 mb-2">
                <span className="font-mono text-xs font-extrabold uppercase">
                  Desk {desk.id}
                </span>
                {isMyDesk && (
                  <span className="font-mono text-[9px] uppercase px-1 bg-[var(--bg-primary)] text-[var(--accent-primary)] font-bold">
                    YOUR DESK
                  </span>
                )}
              </div>

              {isOccupied ? (
                <div className="flex flex-col items-center gap-1 my-auto text-center">
                  <div className="w-10 h-10 bg-[var(--card-bg)] border border-current font-bold text-xl flex items-center justify-center">
                    {desk.avatar}
                  </div>
                  <span className="font-mono text-xs font-bold uppercase truncate max-w-[100px]">
                    {desk.occupantName}
                  </span>
                  <span className="font-mono text-[9px] uppercase font-bold px-1.5 py-0.5 border border-current">
                    {desk.status === 'FOCUSING' ? '🍅 Focusing' : '☕ Break'}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1 my-auto opacity-50">
                  <User className="w-6 h-6" />
                  <span className="font-mono text-[10px] uppercase font-bold">
                    Empty Desk
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
