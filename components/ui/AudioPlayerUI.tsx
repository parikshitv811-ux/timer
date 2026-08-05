'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { audioManager } from '@/lib/audio/AudioManager';
import { TIMER_ALERTS, FOCUS_AMBIENCE, BREAK_AMBIENCE } from '@/lib/audio/sounds';
import { Volume2, VolumeX, Play, Pause, Repeat, Sliders, Music, Bell } from 'lucide-react';

export const AudioPlayerUI: React.FC = () => {
  const {
    alarmSound,
    setAlarmSound,
    alarmVolume,
    isMuted,
    toggleMute,
    ambientVolumes,
    setAmbientVolume,
  } = useAppStore();

  const [activeFocusTrack, setActiveFocusTrack] = React.useState('rain');
  const [activeBreakTrack, setActiveBreakTrack] = React.useState('birds');
  const [loopEnabled, setLoopEnabled] = React.useState(true);

  const handleVolumeChange = (newVol: number) => {
    setAmbientVolume('master', newVol);
    audioManager.setVolume(newVol);
  };

  const handlePreviewFocus = (trackId: string) => {
    setActiveFocusTrack(trackId);
    audioManager.previewTrack(trackId, 'FOCUS');
  };

  const handlePreviewBreak = (trackId: string) => {
    setActiveBreakTrack(trackId);
    audioManager.previewTrack(trackId, 'BREAK');
  };

  const handlePreviewAlert = (alertId: string) => {
    setAlarmSound(alertId as any);
    audioManager.playAlert(alertId);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[var(--border-color)] pb-4 mb-6 gap-4">
        <div>
          <h3 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
            <Music className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>PROFESSIONAL AUDIO CONTROL PANEL</span>
          </h3>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Centralized Web Audio API & HTML5 audio engine with smooth fade transitions.
          </p>
        </div>

        {/* Master Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMute}
            className={`px-4 py-2 border-3 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-2 transition-all ${
              isMuted
                ? 'bg-red-600 text-white'
                : 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isMuted ? 'Muted' : 'Mute Sound'}</span>
          </button>

          <button
            onClick={() => setLoopEnabled(!loopEnabled)}
            className={`px-3 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 ${
              loopEnabled ? 'bg-[var(--accent-tertiary)] text-[var(--border-color)]' : 'bg-[var(--bg-primary)]'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>Loop: {loopEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Master Volume Slider Bar */}
      <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[var(--text-primary)]">
          <Sliders className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>MASTER AUDIO VOLUME: {Math.round(alarmVolume * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : alarmVolume}
          onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
          className="w-full sm:w-64 accent-[var(--accent-primary)] cursor-pointer"
        />
      </div>

      {/* 3 Audio Selection Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1. Focus Ambience Selector */}
        <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)]">
          <span className="font-mono text-xs font-extrabold uppercase text-[var(--accent-primary)] block mb-2 border-b-2 border-[var(--border-color)] pb-1">
            FOCUS AMBIENCE
          </span>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {FOCUS_AMBIENCE.map((track) => {
              const isSelected = activeFocusTrack === track.id;
              return (
                <div
                  key={track.id}
                  className={`p-2.5 border-2 border-[var(--border-color)] flex items-center justify-between font-mono text-xs font-bold uppercase transition-all ${
                    isSelected ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]' : 'bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)]'
                  }`}
                >
                  <span>{track.name}</span>
                  <button
                    onClick={() => handlePreviewFocus(track.id)}
                    className="p-1 border border-current hover:opacity-80"
                    title="Play Preview"
                  >
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Break Ambience Selector */}
        <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)]">
          <span className="font-mono text-xs font-extrabold uppercase text-[var(--accent-primary)] block mb-2 border-b-2 border-[var(--border-color)] pb-1">
            BREAK AMBIENCE
          </span>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {BREAK_AMBIENCE.map((track) => {
              const isSelected = activeBreakTrack === track.id;
              return (
                <div
                  key={track.id}
                  className={`p-2.5 border-2 border-[var(--border-color)] flex items-center justify-between font-mono text-xs font-bold uppercase transition-all ${
                    isSelected ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]' : 'bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)]'
                  }`}
                >
                  <span>{track.name}</span>
                  <button
                    onClick={() => handlePreviewBreak(track.id)}
                    className="p-1 border border-current hover:opacity-80"
                    title="Play Preview"
                  >
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Timer Alert Chime Selector */}
        <div className="p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)]">
          <span className="font-mono text-xs font-extrabold uppercase text-[var(--accent-primary)] block mb-2 border-b-2 border-[var(--border-color)] pb-1">
            TIMER ALERT CHIME
          </span>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {TIMER_ALERTS.map((alertTrack) => {
              const isSelected = alarmSound === alertTrack.id;
              return (
                <div
                  key={alertTrack.id}
                  className={`p-2.5 border-2 border-[var(--border-color)] flex items-center justify-between font-mono text-xs font-bold uppercase transition-all ${
                    isSelected ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]' : 'bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)]'
                  }`}
                >
                  <span>{alertTrack.name}</span>
                  <button
                    onClick={() => handlePreviewAlert(alertTrack.id)}
                    className="p-1 border border-current hover:opacity-80 flex items-center gap-1"
                    title="Play Alert Chime"
                  >
                    <Bell className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
