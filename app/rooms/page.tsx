'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Users, Plus, Lock, Play, Sparkles, BookOpen, Code, Award, Palette, PenTool, Moon } from 'lucide-react';

interface PublicRoom {
  id: string;
  name: string;
  category: string;
  activeCount: number;
  description: string;
  icon: React.ElementType;
}

const PUBLIC_ROOMS: PublicRoom[] = [
  { id: 'r-study', name: 'STUDY ROOM', category: 'For Students', activeCount: 94, description: 'Quiet coworking space for students & university study', icon: BookOpen },
  { id: 'r-coding', name: 'CODING ROOM', category: 'For Developers', activeCount: 124, description: 'Deep work library for software engineering & debugging', icon: Code },
  { id: 'r-exam', name: 'EXAM PREPARATION', category: 'Competitive Exams', activeCount: 88, description: 'Intense retention space for competitive exam preparation', icon: Award },
  { id: 'r-creative', name: 'CREATIVE ROOM', category: 'Artists & Designers', activeCount: 56, description: 'Visual design, 3D modeling, and creative iteration lab', icon: Palette },
  { id: 'r-writing', name: 'WRITING ROOM', category: 'Writers & Authors', activeCount: 42, description: 'Distraction-free draft writing and literature room', icon: PenTool },
  { id: 'r-night', name: 'NIGHT FOCUS', category: 'Late Night Owls', activeCount: 110, description: 'Late-night owl concentration chamber', icon: Moon },
];

export default function RoomsLobbyPage() {
  const { theme, joinRoom } = useAppStore();
  const [customRoomName, setCustomRoomName] = useState('');
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  const handleCreatePrivateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customRoomName.trim()) return;
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setCreatedCode(code);
  };

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
              <Users className="w-10 h-10" />
              <span>GLOBAL VIRTUAL FOCUS ROOMS</span>
            </h1>
            <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
              Walk into a beautiful digital library where thousands of people work silently together.
            </p>
          </div>

          <a
            href="#create-private"
            className="px-4 py-2 border-3 border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)] font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2 shrink-0"
          >
            <Lock className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Create Private Room</span>
          </a>
        </div>

        {/* Public Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {PUBLIC_ROOMS.map((room) => {
            const Icon = room.icon;
            return (
              <div
                key={room.id}
                className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 border-2 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)]">
                      {room.category}
                    </span>
                  </div>

                  <h3 className="font-bebas text-2xl tracking-wider uppercase text-[var(--text-primary)] mb-1">
                    {room.name}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 mb-4">
                    {room.description}
                  </p>

                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)] mb-4">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-none border border-[var(--border-color)] animate-ping" />
                    <span>{room.activeCount} PEOPLE FOCUSING</span>
                  </div>
                </div>

                <Link
                  href={`/rooms/${room.id}`}
                  onClick={() => joinRoom(room.id, room.name)}
                  className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>JOIN ROOM</span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Private Room Creation Section */}
        <div id="create-private" className="p-8 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
          <h2 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase mb-2 flex items-center gap-2">
            <Lock className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>CREATE PRIVATE FRIEND ROOM</span>
          </h2>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase mb-6">
            Create a private study group room for friends or team members (e.g. "JEE Prep Group").
          </p>

          <form onSubmit={handleCreatePrivateRoom} className="flex flex-col sm:flex-row gap-3 max-w-xl mb-4">
            <input
              type="text"
              value={customRoomName}
              onChange={(e) => setCustomRoomName(e.target.value)}
              placeholder="e.g. JEE Preparation Group"
              className="flex-1 p-3 font-mono text-sm bg-[var(--bg-primary)] border-3 border-[var(--border-color)] text-[var(--text-primary)] outline-none font-bold uppercase"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2 shrink-0"
            >
              <Plus className="w-5 h-5" />
              <span>Generate Room Code</span>
            </button>
          </form>

          {createdCode && (
            <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] max-w-xl">
              <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] block mb-1">
                PRIVATE ROOM CODE CREATED:
              </span>
              <div className="font-mono text-2xl font-extrabold text-[var(--text-primary)] tracking-widest border-2 border-[var(--border-color)] p-2 text-center bg-[var(--card-bg)] mb-2">
                {createdCode}
              </div>
              <p className="font-mono text-[10px] uppercase font-bold text-[var(--text-primary)] opacity-80">
                Share this room code or URL with your friends to study together privately.
              </p>
            </div>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
