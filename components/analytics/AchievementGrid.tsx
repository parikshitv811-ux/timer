'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { Award, Flame, Shield, Cpu, Clock, Crown, Zap, Compass, CheckCircle2, Lock } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Flame,
  Shield,
  Award,
  Cpu,
  Clock,
  Crown,
  Zap,
  Compass,
  CheckCircle2,
};

export const AchievementGrid: React.FC = () => {
  const { completedSessions, focusHistory } = useAppStore();

  const totalMinutes = focusHistory.reduce((acc, h) => acc + h.durationMinutes, 0);
  const totalHours = totalMinutes / 60;

  const isUnlocked = (ach: (typeof ACHIEVEMENTS)[0]) => {
    if (ach.requirementType === 'sessions') {
      return completedSessions >= ach.requirementValue;
    }
    if (ach.requirementType === 'hours') {
      return totalHours >= ach.requirementValue;
    }
    if (ach.requirementType === 'streak') {
      return completedSessions >= ach.requirementValue;
    }
    return completedSessions >= ach.requirementValue;
  };

  return (
    <div className="w-full my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-6">
        <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
          <Award className="w-6 h-6 text-[var(--accent-primary)]" />
          <span>CONSTRUCTIVIST INDUSTRIAL BADGES</span>
        </h3>
        <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
          {ACHIEVEMENTS.filter(isUnlocked).length} / {ACHIEVEMENTS.length} UNLOCKED
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((ach) => {
          const Icon = iconMap[ach.iconName] || Award;
          const unlocked = isUnlocked(ach);

          return (
            <div
              key={ach.id}
              className={`p-4 border-3 border-[var(--border-color)] flex items-start gap-4 transition-all ${
                unlocked
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[6px_6px_0px_var(--border-color)]'
                  : 'bg-[var(--bg-primary)] text-[var(--text-primary)] opacity-50 shadow-[2px_2px_0px_var(--border-color)]'
              }`}
            >
              <div
                className={`p-3 border-2 border-current font-bold flex items-center justify-center ${
                  unlocked ? 'bg-[var(--bg-primary)] text-[var(--accent-primary)]' : 'bg-[var(--card-bg)]'
                }`}
              >
                {unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-6 h-6 opacity-60" />}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bebas text-lg tracking-wide uppercase leading-tight">
                    {ach.title}
                  </h4>
                  {unlocked && (
                    <span className="font-mono text-[9px] uppercase font-bold tracking-widest px-1 bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-current">
                      UNLOCKED
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs opacity-90 mt-1">{ach.description}</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
