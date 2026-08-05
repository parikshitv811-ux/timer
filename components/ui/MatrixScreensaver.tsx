'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Power } from 'lucide-react';

export const MatrixScreensaver: React.FC = () => {
  const { isIdleScreensaver, setIdleScreensaver } = useAppStore();
  const [matrixText, setMatrixText] = useState<string[]>([]);

  useEffect(() => {
    let idleTimer: NodeJS.Timeout;
    const resetIdleTimer = () => {
      clearTimeout(idleTimer);
      // Trigger idle screensaver after 5 minutes of total inactivity
      idleTimer = setTimeout(() => {
        setIdleScreensaver(true);
      }, 300000);
    };

    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    resetIdleTimer();

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
    };
  }, [setIdleScreensaver]);

  useEffect(() => {
    if (!isIdleScreensaver) return;
    const interval = setInterval(() => {
      const chars = '01CHRONOFORM-1970-CONSTRUCTIVIST-SYSTEM-OPERATIONAL-FOCUS-';
      let line = '';
      for (let i = 0; i < 40; i++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      setMatrixText((prev) => [line, ...prev.slice(0, 20)]);
    }, 100);

    return () => clearInterval(interval);
  }, [isIdleScreensaver]);

  if (!isIdleScreensaver) return null;

  return (
    <div
      onClick={() => setIdleScreensaver(false)}
      className="fixed inset-0 z-[99999] bg-black text-emerald-500 font-mono text-xs p-8 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
    >
      <div className="flex justify-between items-center border-b border-emerald-800 pb-2">
        <span className="font-bold tracking-widest">[CHRONOFORM ANALOG SCREENSAVER MODE]</span>
        <button
          onClick={() => setIdleScreensaver(false)}
          className="flex items-center gap-1 text-emerald-400 hover:text-white"
        >
          <Power className="w-4 h-4" />
          <span>WAKE MACHINE</span>
        </button>
      </div>

      <div className="my-auto space-y-1 font-bold">
        {matrixText.map((line, idx) => (
          <div key={idx} className="opacity-80 leading-none tracking-widest">
            {line}
          </div>
        ))}
      </div>

      <div className="text-center font-bold animate-pulse text-emerald-400 border-t border-emerald-800 pt-2">
        CLICK ANYWHERE OR PRESS ANY KEY TO RETURN TO CHRONOFORM
      </div>
    </div>
  );
};
