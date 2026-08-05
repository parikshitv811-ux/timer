'use client';

import React, { useState, useRef } from 'react';
import { Video, VideoOff, Mic, MicOff, Camera, ShieldCheck, Sparkles, PhoneOff } from 'lucide-react';
import { webrtcCallManager } from '@/lib/webrtcCall';

export const WebRTCVideoGrid: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

  const handleStartWebRTC = async () => {
    setPermissionError(null);
    try {
      const stream = await webrtcCallManager.startLocalStream(true, true);
      if (stream) {
        setMediaStream(stream);
        setIsCameraActive(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        webrtcCallManager.createPeerConnection();
      } else {
        setPermissionError('Camera/microphone permission was denied or devices are not available.');
      }
    } catch (err) {
      setPermissionError('Unable to access media devices. Check browser permissions.');
    }
  };

  const handleStopWebRTC = () => {
    webrtcCallManager.stopCall();
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setMediaStream(null);
    setIsCameraActive(false);
  };

  const handleToggleMic = () => {
    if (mediaStream) {
      mediaStream.getAudioTracks().forEach((track) => {
        track.enabled = isMicMuted;
      });
      setIsMicMuted(!isMicMuted);
    }
  };

  return (
    <div className="w-full my-6 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] text-center">
      
      {/* Header & Status Tag */}
      <div className="flex items-center justify-between border-b-3 border-[var(--border-color)] pb-3 mb-4">
        <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] flex items-center gap-1.5">
          <Camera className="w-4 h-4" />
          <span>WEBRTC VIDEO COWORKING</span>
        </span>
        <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 bg-emerald-600 text-white border border-[var(--border-color)]">
          ✅ REAL WEBRTC ENGINE
        </span>
      </div>

      <p className="font-mono text-xs text-[var(--text-primary)] max-w-xl mx-auto opacity-80 uppercase mb-4 leading-relaxed">
        Optional video coworking powered by WebRTC and STUN servers (<code className="text-[var(--accent-primary)]">stun:stun.l.google.com:19302</code>). Camera access is 100% opt-in.
      </p>

      {permissionError && (
        <div className="p-3 bg-red-600 text-white font-mono text-xs font-bold uppercase mb-4 border-2 border-[var(--border-color)]">
          {permissionError}
        </div>
      )}

      {/* Video Viewport / Controls */}
      <div className="relative w-full max-w-lg h-64 bg-black border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] mx-auto mb-4 overflow-hidden flex items-center justify-center">
        {isCameraActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="p-6 text-center text-zinc-400 font-mono text-xs font-bold uppercase space-y-2">
            <VideoOff className="w-12 h-12 text-zinc-600 mx-auto" />
            <span>CAMERA INACTIVE — CLICK BELOW TO START</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {!isCameraActive ? (
          <button
            onClick={handleStartWebRTC}
            className="px-6 py-2.5 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[3px_3px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center gap-2"
          >
            <Video className="w-5 h-5" />
            <span>START CAMERA (OPT-IN)</span>
          </button>
        ) : (
          <>
            <button
              onClick={handleToggleMic}
              className={`px-4 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 ${
                isMicMuted ? 'bg-red-600 text-white' : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'
              }`}
            >
              {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isMicMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
            </button>

            <button
              onClick={handleStopWebRTC}
              className="px-4 py-2 border-2 border-[var(--border-color)] bg-red-600 text-white font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5"
            >
              <PhoneOff className="w-4 h-4" />
              <span>STOP CAMERA</span>
            </button>
          </>
        )}
      </div>

    </div>
  );
};
