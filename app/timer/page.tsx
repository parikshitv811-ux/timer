'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { PomodoroEngine } from '@/components/timer/PomodoroEngine';
import { AmbientSoundMachine } from '@/components/ambient/AmbientSoundMachine';
import { SponsoredCard } from '@/components/dashboard/SponsoredCard';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';

export default function TimerPage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <PomodoroEngine />
        <SponsoredCard title="CONSTRUCTIVIST TIME ARCHITECTURE" sponsorName="ChronoForm Machine" description="Non-intrusive focus sponsorship keeps ChronoForm 100% free." />
        <AmbientSoundMachine />
      </main>

      <Footer />
    </div>
  );
}
