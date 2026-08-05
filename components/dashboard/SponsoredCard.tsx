'use client';

import React from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';

interface SponsoredCardProps {
  title?: string;
  sponsorName?: string;
  description?: string;
}

export const SponsoredCard: React.FC<SponsoredCardProps> = ({
  title = 'PREMIUM ANALOG MECHANICAL KEYBOARDS',
  sponsorName = 'Keychron Industrial',
  description = 'Tactile switches designed for high-velocity focus sessions.',
}) => {
  return (
    <div className="w-full my-6 p-4 bg-[var(--card-bg)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2 border-2 border-[var(--border-color)] bg-[var(--accent-tertiary)] text-[var(--border-color)] font-mono text-xs font-bold uppercase">
          SPONSORED
        </div>
        <div>
          <h4 className="font-bebas text-lg tracking-wider text-[var(--text-primary)] uppercase">
            {title} — <span className="text-[var(--accent-primary)]">{sponsorName}</span>
          </h4>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80">
            {description}
          </p>
        </div>
      </div>
      <button
        onClick={() => alert('Opening sponsored focus recommendation...')}
        className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 shrink-0"
      >
        <span>Learn More</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
