'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Image as ImageIcon, RefreshCw } from 'lucide-react';

export default function PostersPage() {
  const { theme, completedSessions, focusHistory } = useAppStore();
  const [posterVariant, setPosterVariant] = useState(0);

  const totalMinutes = focusHistory.reduce((acc, h) => acc + h.durationMinutes, 0);

  const posterStyles = [
    {
      title: 'KINETIC RHYTHM',
      subtitle: 'VOL. 01 — SOVIET CONSTRUCTIVIST ARCHITECTURE',
      quote: 'TIME IS THE MATERIAL FROM WHICH LIFE IS CONSTRUCTED.',
      bg: 'bg-[#D62828]',
      textColor: 'text-[#F5E9D8]',
      accentColor: 'bg-[#F4B400]',
      shapeRotate: 'rotate-45',
    },
    {
      title: 'ANALOG FOCUS MACHINE',
      subtitle: 'VOL. 02 — 1970s RETRO FUTURIST EDITION',
      quote: 'CONTROL YOUR TIME. CONSTRUCT YOUR FUTURE.',
      bg: 'bg-[#F4B400]',
      textColor: 'text-[#13293D]',
      accentColor: 'bg-[#D94E28]',
      shapeRotate: '-rotate-12',
    },
    {
      title: 'SWISS TYPOGRAPHY',
      subtitle: 'VOL. 03 — EXPERIMENTAL GRID SYSTEM',
      quote: 'FORM FOLLOWS DISCIPLINE. FOCUS CREATES MOTION.',
      bg: 'bg-[#111111]',
      textColor: 'text-[#F5E9D8]',
      accentColor: 'bg-[#D62828]',
      shapeRotate: 'rotate-12',
    },
  ];

  const currentStyle = posterStyles[posterVariant % posterStyles.length];

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col items-center">
        
        {/* Banner */}
        <div className="w-full p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-3">
              <ImageIcon className="w-9 h-9 text-[var(--accent-primary)]" />
              <span>PROCEDURAL CONSTRUCTIVIST POSTER GENERATOR</span>
            </h1>
            <p className="font-mono text-xs uppercase font-bold mt-1 opacity-80 text-[var(--text-primary)]">
              Generate daily museum-grade posters infused with your productivity stats.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setPosterVariant((prev) => prev + 1)}
              className="px-4 py-2 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2 hover:bg-[var(--accent-secondary)]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Regenerate Design</span>
            </button>
          </div>
        </div>

        {/* Poster Showcase Container */}
        <div className={`w-full max-w-xl aspect-[3/4] p-8 sm:p-12 border-8 border-[#111111] shadow-[16px_16px_0px_rgba(0,0,0,0.8)] relative flex flex-col justify-between overflow-hidden transition-all duration-300 ${currentStyle.bg} ${currentStyle.textColor}`}>
          
          {/* Halftone texture overlay inside poster */}
          <div className="absolute inset-0 halftone-overlay opacity-15 pointer-events-none" />

          {/* Abstract Diagonal Constructivist Background Shapes */}
          <div
            className={`absolute -right-24 -top-24 w-80 h-80 ${currentStyle.accentColor} border-8 border-[#111111] transform ${currentStyle.shapeRotate} pointer-events-none opacity-80`}
          />
          <div className="absolute -left-20 bottom-1/4 w-60 h-60 border-8 border-[#111111] rounded-full pointer-events-none opacity-50" />

          {/* Top Poster Header */}
          <div className="relative z-10 flex justify-between items-start border-b-4 border-current pb-4">
            <div>
              <span className="font-mono text-xs font-extrabold tracking-widest uppercase block">
                CHRONOFORM EXHIBITION NO. 0{posterVariant + 1}
              </span>
              <span className="font-bebas text-lg tracking-wider uppercase block opacity-80">
                {currentStyle.subtitle}
              </span>
            </div>
            <div className="w-12 h-12 border-4 border-current font-anton text-2xl flex items-center justify-center">
              CF
            </div>
          </div>

          {/* Giant Typography Centerpiece */}
          <div className="relative z-10 my-auto">
            <h2 className="font-anton text-6xl sm:text-7xl uppercase tracking-tighter leading-none mb-4 drop-shadow-[6px_6px_0px_rgba(0,0,0,0.3)]">
              {currentStyle.title}
            </h2>
            <div className="p-4 border-4 border-current bg-black/10 backdrop-blur-xs">
              <p className="font-mono text-xs font-bold uppercase tracking-tight leading-relaxed">
                "{currentStyle.quote}"
              </p>
            </div>
          </div>

          {/* Bottom Statistics Stamp */}
          <div className="relative z-10 border-t-4 border-current pt-4 flex justify-between items-end">
            <div>
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest block opacity-70">
                PRODUCTIVITY STATS STAMP
              </span>
              <div className="font-bebas text-3xl uppercase tracking-wider font-bold">
                {completedSessions} CYCLES / {totalMinutes} MINS FOCUS
              </div>
            </div>
            <span className="font-mono text-xs font-extrabold tracking-widest uppercase px-2 py-1 border-2 border-current">
              2026 EDITION
            </span>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
