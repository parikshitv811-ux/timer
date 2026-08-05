'use client';

import React, { useState, useEffect } from 'react';
import { Quote, RefreshCw } from 'lucide-react';

const CONSTRUCTIVIST_QUOTES = [
  { text: 'Time is the material from which life is constructed.', author: 'Soviet Constructivist Manifesto (1921)' },
  { text: 'Form follows purpose; focus follows discipline.', author: 'Bauhaus Design Principles' },
  { text: 'Do not measure time; construct its quality.', author: 'El Lissitzky' },
  { text: 'Action creates the rhythm of progress.', author: 'Alexander Rodchenko' },
  { text: 'Efficiency is clarity expressed in motion.', author: 'Swiss Typographic Guild' },
  { text: 'Focus is the art of eliminating the irrelevant.', author: 'Jan Tschichold' },
];

export const MotivationalQuote: React.FC = () => {
  const [index, setIndex] = useState(0);

  const nextQuote = () => {
    setIndex((prev) => (prev + 1) % CONSTRUCTIVIST_QUOTES.length);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 p-4 bg-[var(--card-bg)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Quote className="w-6 h-6 text-[var(--accent-primary)] shrink-0" />
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-tight text-[var(--text-primary)]">
            "{CONSTRUCTIVIST_QUOTES[index].text}"
          </p>
          <span className="font-mono text-[10px] font-bold text-[var(--accent-primary)] uppercase">
            — {CONSTRUCTIVIST_QUOTES[index].author}
          </span>
        </div>
      </div>
      <button
        onClick={nextQuote}
        className="p-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[2px_2px_0px_var(--border-color)] transition-all shrink-0"
        title="Next Quote"
      >
        <RefreshCw className="w-4 h-4" />
      </button>
    </div>
  );
};
