'use client';

import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';

export type AdSlotLocation = 'dashboard' | 'completion' | 'room' | 'settings';

interface AdSlotProps {
  location?: AdSlotLocation;
  title?: string;
  sponsorName?: string;
  description?: string;
  linkUrl?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  location = 'dashboard',
  title = 'PREMIUM MECHANICAL FOCUS KEYBOARDS',
  sponsorName = 'Keychron Industrial',
  description = 'Tactile switches engineered for high-velocity focus sessions.',
  linkUrl = '#',
}) => {
  return (
    <div
      className={`w-full p-4 border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] transition-all ${
        location === 'completion'
          ? 'bg-[var(--accent-tertiary)] text-[var(--border-color)] my-4'
          : location === 'room'
          ? 'bg-[var(--card-bg)] text-[var(--text-primary)] my-3'
          : 'bg-[var(--card-bg)] text-[var(--text-primary)] my-6'
      }`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] font-extrabold uppercase px-2 py-0.5 border border-current bg-[var(--bg-primary)] text-[var(--accent-primary)] shrink-0">
            SPONSORED
          </span>
          <div>
            <h4 className="font-bebas text-lg tracking-wider uppercase leading-none">
              {title} — <span className="underline">{sponsorName}</span>
            </h4>
            <p className="font-mono text-[11px] opacity-80 mt-1">
              {description}
            </p>
          </div>
        </div>

        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 border-2 border-current bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1 shrink-0"
        >
          <span>Visit Sponsor</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
