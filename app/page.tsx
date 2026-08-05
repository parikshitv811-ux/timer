'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { MinimalHeroTimer } from '@/components/timer/MinimalHeroTimer';
import { AudioPlayerUI } from '@/components/ui/AudioPlayerUI';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';

export default function HomePage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 flex flex-col items-center justify-center">
        
        {/* Laser-Focused Minimal Hero Timer Experience */}
        <MinimalHeroTimer />

        {/* Professional Sound & Audio Controls Drawer */}
        <div className="w-full mt-12">
          <AudioPlayerUI />
        </div>

      </main>

      <Footer />
    </div>
  );
}
