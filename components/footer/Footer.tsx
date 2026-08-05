'use client';

import React from 'react';
import Link from 'next/link';
import { HelpCircle, Shield, Info, Mail, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[var(--bg-primary)] border-t-4 border-[var(--border-color)] mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* FAQ Section */}
        <div className="mb-12 p-8 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
          <h3 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase mb-6 flex items-center gap-2">
            <HelpCircle className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>HOW CHRONOFORM WORKS — FREQUENTLY ASKED QUESTIONS</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <h4 className="font-bebas text-xl uppercase text-[var(--accent-primary)] mb-2">
                1. What is the Constructivist Pomodoro Method?
              </h4>
              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                The Pomodoro Technique breaks work into focused 25-minute intervals separated by short 5-minute rest breaks. ChronoForm enhances this method with Constructivist visual clarity, kinetic countdown timers, and high quality ambient audio to maximize deep flow states.
              </p>
            </div>

            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <h4 className="font-bebas text-xl uppercase text-[var(--accent-primary)] mb-2">
                2. Are my focus stats saved securely?
              </h4>
              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                Yes! ChronoForm syncs your session statistics, completed cycles, task lists, and custom theme configurations automatically using local storage and backend cloud synchronization endpoints.
              </p>
            </div>

            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <h4 className="font-bebas text-xl uppercase text-[var(--accent-primary)] mb-2">
                3. How do I use ambient audio control panel?
              </h4>
              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                Click the "Sound" toggle in the top navbar or scroll to the Ambient Synthesizer. You can mix high quality focus audio channels (Rain, Ocean, Cafe, Mechanical Keyboard, Vinyl Crackle) using individual volume sliders.
              </p>
            </div>

            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <h4 className="font-bebas text-xl uppercase text-[var(--accent-primary)] mb-2">
                4. What keyboard shortcuts are supported?
              </h4>
              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                Press <code className="px-1 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold">Space</code> to Start/Pause, <code className="px-1 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold">R</code> to Reset, <code className="px-1 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold">F</code> for Fullscreen Focus, <code className="px-1 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold">M</code> to Mute, and <code className="px-1 bg-[var(--card-bg)] border border-[var(--border-color)] font-bold">Ctrl+K</code> to open the Command Palette.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer Credits & Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t-4 border-[var(--border-color)] pt-8 gap-4">
          <div>
            <span className="font-bebas text-2xl tracking-widest uppercase text-[var(--text-primary)] block">
              CHRONOFORM
            </span>
            <span className="font-mono text-[10px] uppercase font-bold text-[var(--text-primary)] opacity-70">
              © 2026 ChronoForm Productivity Machine. Designed with Constructivist & 1970s Retro Aesthetics.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-bold uppercase">
            <Link href="/" className="hover:text-[var(--accent-primary)] underline">Home</Link>
            <Link href="/timer" className="hover:text-[var(--accent-primary)] underline">Timer</Link>
            <Link href="/rooms" className="hover:text-[var(--accent-primary)] underline">Rooms</Link>
            <Link href="/library" className="hover:text-[var(--accent-primary)] underline">Library</Link>
            <Link href="/leaderboard" className="hover:text-[var(--accent-primary)] underline">Leaderboard</Link>
            <Link href="/posters" className="hover:text-[var(--accent-primary)] underline">Posters</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
