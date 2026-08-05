'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CircularProgressRingProps {
  progressPercentage: number; // 0 to 100
  timeString: string;
  modeLabel: string;
  isRunning: boolean;
}

export const CircularProgressRing: React.FC<CircularProgressRingProps> = ({
  progressPercentage,
  timeString,
  modeLabel,
  isRunning,
}) => {
  const size = 320;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  return (
    <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] flex items-center justify-center mx-auto my-4">
      {/* Outer Constructivist SVG Graphic */}
      <svg
        className="w-full h-full transform -rotate-90 filter drop-shadow-[6px_6px_0px_var(--border-color)]"
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background Track Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--card-bg)"
          strokeWidth={strokeWidth}
          fill="none"
          className="border-2 border-[var(--border-color)]"
        />

        {/* Outer Rotating Constructivist Ticks */}
        <g
          className={`transform-origin-center ${
            isRunning ? 'animate-spin-slow' : ''
          }`}
          style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
        >
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 360) / 24;
            return (
              <line
                key={i}
                x1={size / 2}
                y1={12}
                x2={size / 2}
                y2={22}
                stroke="var(--border-color)"
                strokeWidth={i % 3 === 0 ? 4 : 2}
                transform={`rotate(${angle} ${size / 2} ${size / 2})`}
              />
            );
          })}
        </g>

        {/* Animated Progress Arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--accent-primary)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          strokeLinecap="square"
        />
      </svg>

      {/* Inner Central Typography Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
        {/* Mode Badge */}
        <div className="px-3 py-1 bg-[var(--border-color)] text-[var(--bg-primary)] font-mono text-xs uppercase font-extrabold tracking-widest mb-2 border border-[var(--border-color)] shadow-[2px_2px_0px_var(--accent-tertiary)]">
          [{modeLabel}]
        </div>

        {/* Massive Kinetic Time Display */}
        <div className="font-bebas text-6xl sm:text-7xl lg:text-8xl tracking-tight text-[var(--text-primary)] leading-none select-none font-bold">
          {timeString}
        </div>

        {/* State Indicator */}
        <div className="mt-2 flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
          <span
            className={`w-2.5 h-2.5 rounded-none border border-[var(--border-color)] ${
              isRunning ? 'bg-emerald-500 animate-ping' : 'bg-[var(--accent-secondary)]'
            }`}
          />
          <span>{isRunning ? 'CHRONO RUNNING' : 'MACHINE PAUSED'}</span>
        </div>
      </div>

      {/* Constructivist Corner Accent Marks */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[var(--border-color)]" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[var(--border-color)]" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[var(--border-color)]" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[var(--border-color)]" />
    </div>
  );
};
