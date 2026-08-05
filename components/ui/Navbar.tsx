'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import {
  Volume2,
  VolumeX,
  Maximize,
  Search,
  Users,
  Compass,
  Award,
  BookOpen,
  Image as ImageIcon,
  Bot,
  CheckSquare,
  BarChart2,
  Flame,
  MessageSquare,
  Shield,
} from 'lucide-react';
import { FriendRequestModal } from '@/components/social/FriendRequestModal';
import { FocusInviteModal } from '@/components/social/FocusInviteModal';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const {
    streakDays,
    pomodorosCompletedToday,
    isMuted,
    toggleMute,
    setCommandPaletteOpen,
    setFullscreen,
  } = useAppStore();

  const navItems = [
    { href: '/', label: 'Timer', tag: '✅', icon: Compass },
    { href: '/tasks', label: 'Tasks', tag: '✅', icon: CheckSquare },
    { href: '/analytics', label: 'Stats', tag: '✅', icon: BarChart2 },
    { href: '/rooms', label: 'Rooms', tag: '🟡', icon: Users },
    { href: '/friends', label: 'Friends', tag: '🟡', icon: Users },
    { href: '/messages', label: 'Messages', tag: '🟡', icon: MessageSquare },
    { href: '/library', label: 'Library', tag: '🟡', icon: BookOpen },
    { href: '/leaderboard', label: 'Leaderboard', tag: '🔵', icon: Award },
    { href: '/posters', label: 'Posters', tag: '🟡', icon: ImageIcon },
    { href: '/coach', label: 'AI Coach', tag: '🟡', icon: Bot },
    { href: '/disclaimer', label: 'Disclaimer', tag: '📜', icon: Shield },
  ];

  return (
    <>
      <NavbarUI
        pathname={pathname}
        navItems={navItems}
        streakDays={streakDays}
        pomodorosCompletedToday={pomodorosCompletedToday}
        isMuted={isMuted}
        toggleMute={toggleMute}
        setCommandPaletteOpen={setCommandPaletteOpen}
        setFullscreen={setFullscreen}
      />
      <FriendRequestModal />
      <FocusInviteModal />
    </>
  );
};

const NavbarUI: React.FC<{
  pathname: string;
  navItems: any[];
  streakDays: number;
  pomodorosCompletedToday: number;
  isMuted: boolean;
  toggleMute: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setFullscreen: (full: boolean) => void;
}> = ({
  pathname,
  navItems,
  streakDays,
  pomodorosCompletedToday,
  isMuted,
  toggleMute,
  setCommandPaletteOpen,
  setFullscreen,
}) => {
  return (
    <header className="w-full bg-[var(--bg-primary)] border-b-4 border-[var(--border-color)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Branding */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[var(--accent-primary)] border-3 border-[var(--border-color)] flex items-center justify-center font-anton text-2xl text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
              CF
            </div>
            <div className="flex flex-col">
              <span className="font-anton text-2xl sm:text-3xl tracking-wider text-[var(--text-primary)] uppercase leading-none">
                CHRONOFORM
              </span>
              <span className="font-mono text-[9px] uppercase font-bold text-[var(--accent-primary)] tracking-widest leading-none mt-1">
                TACTILE PRODUCTIVITY MACHINE
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1.5 font-mono text-xs font-bold uppercase border-2 transition-all flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)]'
                      : 'bg-transparent text-[var(--text-primary)] border-transparent hover:border-[var(--border-color)] hover:bg-[var(--card-bg)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  <span className="text-[9px] opacity-75">{item.tag}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Badges */}
          <div className="flex items-center gap-2">
            
            {/* Today Stats Badges */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 border-2 border-[var(--border-color)] bg-[var(--card-bg)] font-mono text-xs font-extrabold text-[var(--text-primary)] shadow-[2px_2px_0px_var(--border-color)]">
              <Flame className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>{streakDays}d</span>
              <span className="opacity-40">|</span>
              <span>🍅 {pomodorosCompletedToday}</span>
            </div>

            {/* Command Palette Trigger */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="p-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[2px_2px_0px_var(--border-color)] transition-all font-mono text-xs font-bold uppercase flex items-center gap-1"
              title="Command Palette (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Ctrl+K</span>
            </button>

            {/* Fullscreen Focus Toggle */}
            <button
              onClick={() => setFullscreen(true)}
              className="p-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[2px_2px_0px_var(--border-color)] transition-all"
              title="Fullscreen Mode (F)"
            >
              <Maximize className="w-4 h-4" />
            </button>

            {/* Audio Mute Toggle */}
            <button
              onClick={toggleMute}
              className={`p-2 border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)] transition-all ${
                isMuted
                  ? 'bg-red-600 text-white'
                  : 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
              }`}
              title="Toggle Audio Mute"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
