'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { VirtualDeskGrid } from '@/components/library/VirtualDeskGrid';
import { AmbientSoundMachine } from '@/components/ambient/AmbientSoundMachine';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Library } from 'lucide-react';

export default function LibraryPage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
            <Library className="w-10 h-10" />
            <span>VIRTUAL DIGITAL LIBRARY</span>
          </h1>
          <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
            Select a numbered desk, study in warm ambient atmosphere, and focus alongside thousands of global peers.
          </p>
        </div>

        {/* 24-Desk Map */}
        <VirtualDeskGrid />

        {/* Library Ambient Sound Synthesizer */}
        <AmbientSoundMachine />

      </main>

      <Footer />
    </div>
  );
}
