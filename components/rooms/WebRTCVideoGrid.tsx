'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Camera, CameraOff, Mic, MicOff, Eye, EyeOff, ShieldCheck, X } from 'lucide-react';

export const WebRTCVideoGrid: React.FC = () => {
  const {
    isCameraOn,
    toggleCamera,
    isMicOn,
    toggleMic,
    blurBackground,
    roomMembers,
  } = useAppStore();

  const [hasPermission, setHasPermission] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const requestCameraAccess = () => {
    setHasPermission(true);
    toggleCamera();
  };

  return (
    <div className="w-full my-6 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-6">
        <div>
          <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
            <Camera className="w-6 h-6 text-[var(--accent-primary)]" />
            <span>WEBRTC VIDEO STUDY ROOM</span>
          </h3>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Optional silent video coworking. Camera permission required. Never forced.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mic Toggle */}
          <button
            onClick={toggleMic}
            className={`p-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] transition-all flex items-center gap-1 ${
              isMicOn
                ? 'bg-emerald-600 text-white'
                : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'
            }`}
          >
            {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span>{isMicOn ? 'Mic On' : 'Muted'}</span>
          </button>

          {/* Camera Toggle */}
          <button
            onClick={hasPermission ? toggleCamera : requestCameraAccess}
            className={`p-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] transition-all flex items-center gap-1 ${
              isCameraOn
                ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'
            }`}
          >
            {isCameraOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
            <span>{isCameraOn ? 'Camera On' : 'Avatar Only'}</span>
          </button>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {/* User Self Video Box */}
        <div className="aspect-video bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] relative flex flex-col items-center justify-center overflow-hidden">
          {isCameraOn ? (
            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold p-4 text-center">
              [LIVE WEBRTC VIDEO FEED ACTIVE]
              <br />
              (Background Blur: {blurBackground ? 'ON' : 'OFF'})
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 p-4 text-center">
              <div className="w-12 h-12 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-2 border-[var(--border-color)] font-anton text-2xl flex items-center justify-center">
                YOU
              </div>
              <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
                You (Avatar Mode)
              </span>
            </div>
          )}
          <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 text-white font-mono text-[9px] font-bold uppercase">
            {isCameraOn ? '🎥 Live Video' : '👤 Avatar'}
          </span>
        </div>

        {/* Room Participants Grid */}
        {roomMembers.map((m) => (
          <div
            key={m.id}
            className="aspect-video bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)] relative flex flex-col items-center justify-center"
          >
            <div className="w-12 h-12 bg-[var(--card-bg)] border-2 border-[var(--border-color)] font-bold text-2xl flex items-center justify-center mb-1">
              {m.avatar}
            </div>
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
              {m.name}
            </span>
            <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 border border-[var(--border-color)] bg-[var(--accent-tertiary)] mt-1 font-bold">
              {m.status === 'FOCUSING' ? '🍅 Focusing' : '☕ Break'}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};
