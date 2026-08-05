'use client';

import React from 'react';
import { Video, ShieldAlert, Sparkles, Camera } from 'lucide-react';

export const WebRTCVideoGrid: React.FC = () => {
  return (
    <div className="w-full my-6 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] text-center">
      
      {/* Authentic Feature Status Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white font-mono text-xs font-bold uppercase border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)] mb-4">
        <Sparkles className="w-4 h-4 fill-current" />
        <span>FEATURE STATUS: 🔵 COMING SOON</span>
      </div>

      <h3 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase mb-2 flex items-center justify-center gap-2">
        <Camera className="w-7 h-7 text-[var(--accent-primary)]" />
        <span>VIDEO COWORKING ROOMS</span>
      </h3>

      <p className="font-mono text-xs text-[var(--text-primary)] max-w-xl mx-auto opacity-80 uppercase mb-6 leading-relaxed">
        Real WebRTC peer-to-peer camera rooms are currently in development. When live, cameras will always be 100% optional with explicit browser permission prompts.
      </p>

      {/* Placeholder Preview Box */}
      <div className="p-8 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex flex-col items-center justify-center max-w-md mx-auto">
        <ShieldAlert className="w-12 h-12 text-[var(--accent-primary)] mb-3" />
        <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] mb-1">
          ZERO FAKE CAMERA CARDS
        </span>
        <p className="font-mono text-[10px] opacity-75 uppercase">
          ChronoForm never renders simulated video users. Real peer streaming will activate here.
        </p>
      </div>

    </div>
  );
};
