'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/ui/Navbar';
import { WebRTCVideoGrid } from '@/components/rooms/WebRTCVideoGrid';
import { RoomChat } from '@/components/rooms/RoomChat';
import { HeroTimer } from '@/components/timer/HeroTimer';
import { TimerControls } from '@/components/timer/TimerControls';
import { AmbientSoundMachine } from '@/components/ambient/AmbientSoundMachine';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Users, ArrowLeft, CheckCircle, Coffee } from 'lucide-react';

export default function RoomDetailPage({ params }: { params: { roomId: string } }) {
  const { theme, currentRoomName, roomMembers } = useAppStore();

  const formattedRoomTitle = currentRoomName || params.roomId.toUpperCase().replace('-', ' ');

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Room Header Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase underline mb-2 opacity-90 hover:opacity-100"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Rooms</span>
            </Link>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
              <Users className="w-9 h-9" />
              <span>{formattedRoomTitle}</span>
            </h1>
            <span className="font-mono text-xs uppercase font-bold opacity-90">
              Shared Coworking Timer • 87 Focusing Online
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase px-3 py-1.5 border-2 border-current bg-[var(--bg-primary)] text-[var(--accent-primary)] shadow-[3px_3px_0px_var(--border-color)]">
            <span className="w-3 h-3 bg-emerald-500 rounded-none border border-[var(--border-color)] animate-ping" />
            <span>LIVE SYNC ACTIVE</span>
          </div>
        </div>

        {/* Top Grid: Shared Timer + Room Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col items-center">
            <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase mb-2">
              SHARED COWORKING COUNTDOWN
            </h3>
            <HeroTimer />
            <TimerControls />
          </div>

          {/* Room Live Discussion Chat */}
          <div>
            <RoomChat />
          </div>
        </div>

        {/* WebRTC Video Coworking Grid */}
        <WebRTCVideoGrid />

        {/* Ambient Sound Synthesizer */}
        <AmbientSoundMachine />

      </main>

      <Footer />
    </div>
  );
}
