'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Search, Play, RotateCcw, Maximize, Palette, Volume2, CheckSquare, BarChart2, X, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const CommandPalette: React.FC = () => {
  const router = useRouter();
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    startTimer,
    pauseTimer,
    resetTimer,
    selectPreset,
    setTheme,
    toggleMute,
    setFullscreen,
    isRunning,
  } = useAppStore();

  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const actions = [
    {
      id: 'toggle-timer',
      title: isRunning ? 'Pause Timer' : 'Start Timer',
      category: 'Timer Controls',
      icon: Play,
      run: () => {
        if (isRunning) pauseTimer();
        else startTimer();
      },
    },
    {
      id: 'reset-timer',
      title: 'Reset Current Timer Session',
      category: 'Timer Controls',
      icon: RotateCcw,
      run: () => resetTimer(),
    },
    {
      id: 'preset-classic',
      title: 'Mode: Classic Pomodoro (25 / 5 min)',
      category: 'Modes',
      icon: Sparkles,
      run: () => {
        selectPreset('classic');
        router.push('/timer');
      },
    },
    {
      id: 'preset-deepwork',
      title: 'Mode: Deep Work (50 / 10 min)',
      category: 'Modes',
      icon: Sparkles,
      run: () => {
        selectPreset('deepwork');
        router.push('/timer');
      },
    },
    {
      id: 'preset-flow',
      title: 'Mode: Ultra Flow (90 / 20 min)',
      category: 'Modes',
      icon: Sparkles,
      run: () => {
        selectPreset('flow');
        router.push('/timer');
      },
    },
    {
      id: 'preset-coding',
      title: 'Mode: Coding & Engineering (50 / 10 min)',
      category: 'Modes',
      icon: Sparkles,
      run: () => {
        selectPreset('coding');
        router.push('/timer');
      },
    },
    {
      id: 'fullscreen',
      title: 'Toggle Fullscreen Focus Mode',
      category: 'View',
      icon: Maximize,
      run: () => setFullscreen(true),
    },
    {
      id: 'nav-tasks',
      title: 'Go to Task Manager',
      category: 'Navigation',
      icon: CheckSquare,
      run: () => router.push('/tasks'),
    },
    {
      id: 'nav-stats',
      title: 'Go to Statistics & Analytics',
      category: 'Navigation',
      icon: BarChart2,
      run: () => router.push('/analytics'),
    },
    {
      id: 'theme-constructivism',
      title: 'Theme: Constructivist Design',
      category: 'Themes',
      icon: Palette,
      run: () => setTheme('constructivism'),
    },
    {
      id: 'theme-retro70s',
      title: 'Theme: 1970s Retro Futurism',
      category: 'Themes',
      icon: Palette,
      run: () => setTheme('retro70s'),
    },
    {
      id: 'theme-brutalist',
      title: 'Theme: Brutalist Design',
      category: 'Themes',
      icon: Palette,
      run: () => setTheme('brutalist'),
    },
    {
      id: 'theme-swiss',
      title: 'Theme: Swiss Modernism',
      category: 'Themes',
      icon: Palette,
      run: () => setTheme('swiss'),
    },
    {
      id: 'toggle-mute',
      title: 'Toggle Mute Sound',
      category: 'Audio',
      icon: Volume2,
      run: () => toggleMute(),
    },
  ];

  const filtered = actions.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase()) || a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div className="w-full max-w-2xl bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[10px_10px_0px_var(--border-color)] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header Search Box */}
        <div className="flex items-center gap-3 px-4 py-3 border-b-4 border-[var(--border-color)] bg-[var(--card-bg)]">
          <Search className="w-6 h-6 text-[var(--accent-primary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, mode, theme, or shortcut..."
            className="w-full bg-transparent font-mono text-base sm:text-lg uppercase outline-none placeholder:text-[var(--text-primary)] placeholder:opacity-50 text-[var(--text-primary)] font-bold"
            autoFocus
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 border-2 border-[var(--border-color)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y-2 divide-[var(--border-color)]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center font-mono text-sm uppercase opacity-70">
              No matching command found.
            </div>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => {
                    action.run();
                    setCommandPaletteOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-left font-mono hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[var(--accent-primary)] group-hover:text-[var(--bg-primary)]" />
                    <span className="font-bold text-sm uppercase">{action.title}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] group-hover:bg-[var(--bg-primary)]">
                    {action.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t-4 border-[var(--border-color)] bg-[var(--card-bg)] flex justify-between items-center font-mono text-[10px] uppercase font-bold">
          <span>Navigate with mouse or keyboard</span>
          <span>ESC to Close</span>
        </div>

      </div>
    </div>
  );
};
