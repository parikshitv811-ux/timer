'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { UserPlus, Check, X } from 'lucide-react';

export const FriendRequestModal: React.FC = () => {
  const { friendRequests, acceptFriendRequest, declineFriendRequest } = useAppStore();

  const pendingRequests = friendRequests.filter((r) => r.status === 'PENDING');

  if (pendingRequests.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[999] max-w-md w-full p-4 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] animate-in slide-in-from-bottom duration-200">
      <div className="flex items-center gap-2 border-b-2 border-[var(--border-color)] pb-2 mb-3">
        <UserPlus className="w-5 h-5 text-[var(--accent-primary)]" />
        <h4 className="font-bebas text-xl uppercase tracking-wider text-[var(--text-primary)]">
          INCOMING FRIEND REQUEST
        </h4>
      </div>

      {pendingRequests.map((req) => (
        <div key={req.id} className="p-3 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] mb-2 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold uppercase block text-[var(--text-primary)]">
              {req.senderName} (@{req.senderUsername})
            </span>
            <span className="font-mono text-[10px] text-[var(--accent-primary)] uppercase font-bold">
              Wants to focus together
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => acceptFriendRequest(req.id)}
              className="p-1.5 border-2 border-[var(--border-color)] bg-emerald-600 text-white font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1"
            >
              <Check className="w-4 h-4" />
              <span>Accept</span>
            </button>
            <button
              onClick={() => declineFriendRequest(req.id)}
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
