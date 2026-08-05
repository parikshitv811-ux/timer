'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { HeroTimer } from '@/components/timer/HeroTimer';
import { TimerControls } from '@/components/timer/TimerControls';
import { PresetSelector } from '@/components/timer/PresetSelector';
import { AmbientSoundMachine } from '@/components/ambient/AmbientSoundMachine';
import { MotivationalQuote } from '@/components/ui/MotivationalQuote';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';

export default function HomePage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
        
        {/* Constructivist Hero Diagonal Banner */}
        <div className="relative mb-8 p-6 sm:p-10 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[10px_10px_0px_var(--border-color)] overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-full bg-diagonal-stripes bg-stripes opacity-15 pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <span className="font-mono text-xs uppercase font-extrabold tracking-widest px-2 py-0.5 bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-current inline-block mb-3">
              [ANALOG TIME ARCHITECTURE]
            </span>
            <h1 className="font-anton text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-none drop-shadow-[4px_4px_0px_var(--border-color)]">
              CONSTRUCT YOUR FOCUS. CONTROL YOUR RHYTHM.
            </h1>
            <p className="font-mono text-xs sm:text-sm uppercase font-bold mt-3 opacity-90 max-w-2xl">
              An experimental productivity machine inspired by Soviet Constructivism, 1970s graphic posters, and Swiss typographic geometry.
            </p>
          </div>
        </div>

        {/* Motivational Quote Stamp */}
        <MotivationalQuote />

        {/* Core Hero Timer Section */}
        <HeroTimer />

        {/* Tactile Timer Control Buttons */}
        <TimerControls />

        {/* Quick Minute & Mode Preset Selector */}
        <PresetSelector />

        {/* Web Audio API Ambient Sound Synthesizer */}
        <AmbientSoundMachine />

      </main>

      <Footer />
    </div>
  );
}
