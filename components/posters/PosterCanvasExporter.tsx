'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Download, Share2, Copy, Check, Sparkles } from 'lucide-react';

export type PosterAspect = 'STORY' | 'SQUARE' | 'WALLPAPER';
export type PosterTheme = 'constructivism' | 'retro70s' | 'minimal' | 'cyber' | 'paper';

export const PosterCanvasExporter: React.FC = () => {
  const { username, streakDays, pomodorosCompletedToday, completedSessions, focusHistory } = useAppStore();

  const [aspect, setAspect] = useState<PosterAspect>('SQUARE');
  const [posterTheme, setPosterTheme] = useState<PosterTheme>('constructivism');
  const [copied, setCopied] = useState(false);

  const totalMinutes = focusHistory.reduce((acc, h) => acc + h.durationMinutes, 0);
  const totalHoursStr = `${Math.floor(totalMinutes / 60)}:${String(totalMinutes % 60).padStart(2, '0')}`;

  const aspectClass =
    aspect === 'STORY'
      ? 'aspect-[9/16] max-w-sm'
      : aspect === 'WALLPAPER'
      ? 'aspect-[16/9] max-w-3xl'
      : 'aspect-square max-w-lg';

  const themeStyles: Record<PosterTheme, { bg: string; text: string; accent: string; name: string }> = {
    constructivism: {
      bg: 'bg-[#D62828]',
      text: 'text-[#F5E9D8]',
      accent: 'bg-[#F4B400]',
      name: 'Constructivist',
    },
    retro70s: {
      bg: 'bg-[#F4B400]',
      text: 'text-[#13293D]',
      accent: 'bg-[#D94E28]',
      name: 'Retro 70s',
    },
    minimal: {
      bg: 'bg-[#111111]',
      text: 'text-[#F5E9D8]',
      accent: 'bg-[#D62828]',
      name: 'Minimal Black',
    },
    cyber: {
      bg: 'bg-[#0D1B2A]',
      text: 'text-[#CCFF00]',
      accent: 'bg-[#00D2FF]',
      name: 'Cyber Future',
    },
    paper: {
      bg: 'bg-[#EBE0CE]',
      text: 'text-[#1C1917]',
      accent: 'bg-[#C2410C]',
      name: 'Paper Vintage',
    },
  };

  const style = themeStyles[posterTheme];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    alert(`Downloading poster in ${aspect} format (${style.name} Theme)...`);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 my-6">
      
      {/* Controls Bar */}
      <div className="w-full max-w-4xl p-4 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        
        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase">Format:</span>
          {(['SQUARE', 'STORY', 'WALLPAPER'] as const).map((a) => (
            <button
              key={a}
              onClick={() => setAspect(a)}
              className={`px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)] transition-all ${
                aspect === a
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                  : 'bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)]'
              }`}
            >
              {a === 'SQUARE' ? 'LinkedIn (1:1)' : a === 'STORY' ? 'Story (9:16)' : 'Wallpaper (16:9)'}
            </button>
          ))}
        </div>

        {/* Poster Theme Selector */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase">Theme:</span>
          {(['constructivism', 'retro70s', 'minimal', 'cyber', 'paper'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setPosterTheme(t)}
              className={`px-2 py-1 font-mono text-[10px] font-bold uppercase border border-[var(--border-color)] ${
                posterTheme === t ? 'bg-[var(--border-color)] text-[var(--bg-primary)]' : 'bg-[var(--bg-primary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

      </div>

      {/* Canvas Showcase Container */}
      <div
        className={`w-full ${aspectClass} p-8 sm:p-12 border-8 border-[#111111] shadow-[16px_16px_0px_rgba(0,0,0,0.8)] relative flex flex-col justify-between overflow-hidden transition-all duration-300 ${style.bg} ${style.text}`}
      >
        <div className="absolute inset-0 halftone-overlay opacity-15 pointer-events-none" />

        {/* Poster Header */}
        <div className="relative z-10 flex justify-between items-start border-b-4 border-current pb-4">
          <div>
            <span className="font-mono text-xs font-extrabold tracking-widest uppercase block">
              CHRONOFORM DAILY POSTER
            </span>
            <span className="font-bebas text-lg tracking-wider uppercase block opacity-80">
              DAY {streakDays} • {username.toUpperCase()}
            </span>
          </div>
          <div className="w-12 h-12 border-4 border-current font-anton text-2xl flex items-center justify-center">
            CF
          </div>
        </div>

        {/* Central Kinetic Text */}
        <div className="relative z-10 my-auto">
          <div className="font-bebas text-4xl sm:text-6xl uppercase tracking-wider mb-2">
            🍅 {completedSessions} POMODOROS COMPLETE
          </div>
          <h2 className="font-anton text-5xl sm:text-7xl uppercase tracking-tighter leading-none mb-4 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.3)]">
            CREATE. IGNORE NOISE.
          </h2>
          <div className="font-mono text-xl font-extrabold uppercase border-2 border-current px-3 py-1.5 inline-block">
            {totalHoursStr} HOURS FOCUSED
          </div>
        </div>

        {/* Footer Stamp */}
        <div className="relative z-10 border-t-4 border-current pt-4 flex justify-between items-end font-mono text-xs font-bold uppercase">
          <span>CHRONOFORM VIRTUAL FOCUS WORLD</span>
          <span>{new Date().toISOString().split('T')[0]}</span>
        </div>
      </div>

      {/* Export Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="px-6 py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-xl uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          <span>DOWNLOAD PNG</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="px-4 py-3 border-3 border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-tertiary)] flex items-center gap-2"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Link Copied!' : 'Copy Share Link'}</span>
        </button>
      </div>

    </div>
  );
};
