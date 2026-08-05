'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Volume2, VolumeX, Palette, Command, Users, Library, Trophy, Bot, CheckSquare, Image as ImageIcon, User, Timer } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { isMuted, toggleMute, setCommandPaletteOpen, theme, setTheme } = useAppStore();

  const navLinks = [
    { href: '/', label: 'Dashboard', icon: Timer },
    { href: '/timer', label: 'Timer', icon: Timer },
    { href: '/rooms', label: 'Rooms', icon: Users },
    { href: '/library', label: 'Library', icon: Library },
    { href: '/friends', label: 'Friends', icon: Users },
    { href: '/leaderboard', label: 'Rankings', icon: Trophy },
    { href: '/posters', label: 'Posters', icon: ImageIcon },
    { href: '/coach', label: 'AI Coach', icon: Bot },
    { href: '/tasks', label: 'Tasks', icon: CheckSquare },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  const themes: { id: any; name: string }[] = [
    { id: 'constructivism', name: 'Constructivism' },
    { id: 'retro70s', name: 'Retro 70s' },
    { id: 'brutalist', name: 'Brutalist' },
    { id: 'minimalDark', name: 'Minimal Black' },
    { id: 'paperPoster', name: 'Paper Poster' },
    { id: 'swiss', name: 'Swiss Design' },
    { id: 'experimental', name: 'Experimental' },
    { id: 'light', name: 'Light Mode' },
  ];

  return (
    <header className="w-full bg-[var(--bg-primary)] border-b-4 border-[var(--border-color)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 bg-[var(--accent-primary)] border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] flex items-center justify-center font-anton text-2xl text-[var(--bg-primary)] transform -rotate-3 group-hover:rotate-0 transition-transform">
            CF
          </div>
          <div>
            <span className="font-bebas text-3xl sm:text-4xl tracking-wider uppercase text-[var(--text-primary)] block leading-none">
              CHRONO<span className="text-[var(--accent-primary)]">FORM</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-primary)] opacity-70 block -mt-1">
              [VIRTUAL FOCUS WORLD v2.0]
            </span>
          </div>
        </Link>

        {/* Scrollable Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto py-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider border-2 border-[var(--border-color)] flex items-center gap-1 transition-all ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)]'
                    : 'hover:bg-[var(--card-bg)] shadow-[2px_2px_0px_var(--border-color)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* Mute Button */}
          <button
            onClick={toggleMute}
            className="p-2 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] shadow-[3px_3px_0px_var(--border-color)] transition-all flex items-center gap-1 font-mono text-xs font-bold"
            title="Toggle Audio (M)"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline uppercase">{isMuted ? 'Muted' : 'Sound'}</span>
          </button>

          {/* Theme Dropdown */}
          <div className="relative group">
            <button
              className="p-2 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)] transition-all flex items-center gap-1 font-mono text-xs font-bold uppercase"
              title="Change Theme"
            >
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">Theme</span>
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 border-4 border-[var(--border-color)] bg-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] p-2 hidden group-hover:block z-50">
              <p className="font-mono text-[10px] uppercase font-bold text-[var(--accent-primary)] mb-2 border-b-2 border-[var(--border-color)] pb-1">
                Visual Aesthetic
              </p>
              <div className="flex flex-col gap-1">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`text-left px-3 py-1.5 font-mono text-xs uppercase font-bold border border-transparent transition-all ${
                      theme === t.id
                        ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] border-[var(--border-color)]'
                        : 'hover:bg-[var(--card-bg)] hover:border-[var(--border-color)]'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Command Palette Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 border-2 border-[var(--border-color)] bg-[var(--accent-secondary)] text-[var(--bg-primary)] shadow-[3px_3px_0px_var(--border-color)] hover:bg-[var(--accent-primary)] transition-all flex items-center gap-1 font-mono text-xs font-bold uppercase"
            title="Command Palette (Ctrl+K)"
          >
            <Command className="w-4 h-4" />
            <span className="hidden sm:inline">Ctrl+K</span>
          </button>
        </div>

      </div>
    </header>
  );
};
