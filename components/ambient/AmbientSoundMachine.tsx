'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { CloudRain, Trees, Coffee, Waves, Flame, CloudLightning, Wind, BookOpen, Keyboard, Disc, Volume2, Radio } from 'lucide-react';

interface AmbientSoundChannel {
  id: string;
  name: string;
  category: string;
  icon: React.ElementType;
}

const AMBIENT_CHANNELS: AmbientSoundChannel[] = [
  { id: 'rain', name: 'Rainfall', category: 'Nature', icon: CloudRain },
  { id: 'ocean', name: 'Ocean Waves', category: 'Nature', icon: Waves },
  { id: 'forest', name: 'Deep Forest', category: 'Nature', icon: Trees },
  { id: 'thunder', name: 'Thunderstorm', category: 'Nature', icon: CloudLightning },
  { id: 'wind', name: 'Mountain Wind', category: 'Nature', icon: Wind },
  { id: 'fireplace', name: 'Fireplace', category: 'Cozy', icon: Flame },
  { id: 'cafe', name: 'Retro Cafe', category: 'Places', icon: Coffee },
  { id: 'library', name: 'Quiet Library', category: 'Places', icon: BookOpen },
  { id: 'keyboard', name: 'Mechanical Keyboard', category: 'Analog', icon: Keyboard },
  { id: 'vinyl', name: 'Vinyl Crackle', category: 'Analog', icon: Disc },
  { id: 'white', name: 'White Noise', category: 'Synthetic', icon: Radio },
  { id: 'pink', name: 'Pink Noise', category: 'Synthetic', icon: Radio },
];

export const AmbientSoundMachine: React.FC = () => {
  const { ambientVolumes, setAmbientVolume } = useAppStore();

  return (
    <section className="w-full max-w-5xl mx-auto my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-6">
        <div>
          <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[var(--accent-primary)]" />
            <span>AMBIENT SOUND SYNTHESIZER</span>
          </h3>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Procedural Web Audio API soundscape generator. Adjust sliders to mix channels.
          </p>
        </div>
      </div>

      {/* Grid of Sound Channels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {AMBIENT_CHANNELS.map((ch) => {
          const Icon = ch.icon;
          const currentVol = ambientVolumes[ch.id] || 0;
          const isActive = currentVol > 0;

          return (
            <div
              key={ch.id}
              className={`p-3 border-3 border-[var(--border-color)] flex flex-col justify-between transition-all ${
                isActive
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[4px_4px_0px_var(--border-color)]'
                  : 'bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-[2px_2px_0px_var(--border-color)]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-1 border border-current">
                  {Math.round(currentVol * 100)}%
                </span>
              </div>

              <span className="font-bebas text-base uppercase tracking-wider block mb-2 leading-none">
                {ch.name}
              </span>

              {/* Volume Slider */}
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={currentVol}
                onChange={(e) => setAmbientVolume(ch.id, parseFloat(e.target.value))}
                className="w-full accent-[var(--border-color)] cursor-pointer"
              />
            </div>
          );
        })}
      </div>

    </section>
  );
};
