'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { X, Clock, Check } from 'lucide-react';

interface CustomTimerModalProps {
  onClose: () => void;
}

export const CustomTimerModal: React.FC<CustomTimerModalProps> = ({ onClose }) => {
  const { setCustomDuration } = useAppStore();

  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalMinutes = hours * 60 + minutes + seconds / 60;
    if (totalMinutes > 0) {
      setCustomDuration(totalMinutes);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[10px_10px_0px_var(--border-color)] p-6 relative">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-6">
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-[var(--accent-primary)]" />
            <h2 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase">
              CUSTOM CHRONO INTERVAL
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 border-2 border-[var(--border-color)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {/* Hours */}
            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">Hours</label>
              <input
                type="number"
                min="0"
                max="24"
                value={hours}
                onChange={(e) => setHours(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full p-3 font-mono text-xl font-bold bg-[var(--card-bg)] border-3 border-[var(--border-color)] text-center outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            {/* Minutes */}
            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">Minutes</label>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full p-3 font-mono text-xl font-bold bg-[var(--card-bg)] border-3 border-[var(--border-color)] text-center outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            {/* Seconds */}
            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full p-3 font-mono text-xl font-bold bg-[var(--card-bg)] border-3 border-[var(--border-color)] text-center outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>

          {/* Preset Buttons inside Modal */}
          <div>
            <label className="block font-mono text-xs font-bold uppercase mb-2">Quick Pick Minutes</label>
            <div className="grid grid-cols-5 gap-2">
              {[10, 15, 25, 45, 60].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setHours(Math.floor(m / 60));
                    setMinutes(m % 60);
                    setSeconds(0);
                  }}
                  className="py-1.5 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] font-mono text-xs font-bold"
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 border-4 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)] font-anton text-xl uppercase tracking-wider hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
          >
            <Check className="w-6 h-6" />
            <span>APPLY CUSTOM CHRONO</span>
          </button>
        </form>

      </div>
    </div>
  );
};
