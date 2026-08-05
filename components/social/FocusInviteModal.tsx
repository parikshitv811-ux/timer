'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Play, Check, X, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const FocusInviteModal: React.FC = () => {
  const router = useRouter();
  const { focusInvites, acceptFocusInvite, declineFocusInvite } = useAppStore();

  const pendingInvites = focusInvites.filter((i) => i.status === 'PENDING');

  if (pendingInvites.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-[999] max-w-md w-full p-4 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] animate-in slide-in-from-top duration-200">
      <div className="flex items-center gap-2 border-b-2 border-current pb-2 mb-3">
        <Sparkles className="w-5 h-5 fill-current" />
        <h4 className="font-bebas text-xl uppercase tracking-wider">
          POMODORO SESSION INVITATION
        </h4>
      </div>

      {pendingInvites.map((invite) => (
        <div key={invite.id} className="p-3 bg-[var(--card-bg)] text-[var(--text-primary)] border-2 border-[var(--border-color)] mb-2 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold uppercase block">
              {invite.senderName} invited you!
            </span>
            <span className="font-mono text-[10px] text-[var(--accent-primary)] uppercase font-extrabold">
              Join 2-Player Private Focus Room
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                acceptFocusInvite(invite.id);
                router.push(`/rooms/${invite.roomId}`);
              }}
              className="px-3 py-1.5 border-2 border-[var(--border-color)] bg-emerald-600 text-white font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Join Focus</span>
            </button>
            <button
              onClick={() => declineFocusInvite(invite.id)}
              className="p-1.5 border-2 border-[var(--border-color)] bg-red-600 text-white font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
