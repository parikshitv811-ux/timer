'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { FocusGreeting } from '@/components/dashboard/FocusGreeting';
import { DashboardWidgets } from '@/components/dashboard/DashboardWidgets';
import { SponsoredCard } from '@/components/dashboard/SponsoredCard';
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
        
        {/* Main Focus Dashboard Header */}
        <FocusGreeting />

        {/* Motivational Quote Stamp */}
        <MotivationalQuote />

        {/* Key Dashboard Widgets & Social Feed */}
        <DashboardWidgets />

        {/* Non-Intrusive Sponsored Card */}
        <SponsoredCard />

        {/* Core Hero Timer Section */}
        <HeroTimer />

        {/* Tactile Timer Control Buttons */}
        <TimerControls />

        {/* Quick Minute & Mode Preset Selector */}
        <PresetSelector />

        {/* Professional Ambient Sound Machine */}
        <AmbientSoundMachine />

      </main>

      <Footer />
    </div>
  );
}
