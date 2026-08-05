'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { MessageSquare, Send, Play, Video, Phone, CheckCircle2, Shield, User } from 'lucide-react';
import { webrtcCallManager } from '@/lib/webrtcCall';

export default function DirectChatPage() {
  const params = useParams();
  const rawUserId = (params.userId as string) || 'codingrahul';
  const targetUsername = rawUserId.replace(/^%40|^@/, '');

  const { theme, sendFocusInvite } = useAppStore();

  const [inputMessage, setInputMessage] = useState('');
  const [inviteSent, setInviteSent] = useState(false);
  const [inCall, setInCall] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: targetUsername, text: 'Hey! Ready for our 50-minute GATE prep session?', time: '12:30 PM' },
    { id: '2', sender: 'me', text: 'Yes! Joining the private room now.', time: '12:32 PM' },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    const newMsg = {
      id: String(Date.now()),
      sender: 'me',
      text: inputMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
  };

  const handleFocusInvite = () => {
    sendFocusInvite(targetUsername);
    setInviteSent(true);
  };

  const handleStartCall = async () => {
    const stream = await webrtcCallManager.startLocalStream(true, true);
    if (stream) {
      webrtcCallManager.createPeerConnection();
      setInCall(true);
    }
  };

  const handleEndCall = () => {
    webrtcCallManager.stopCall();
    setInCall(false);
  };

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Header */}
        <div className="p-5 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[var(--accent-primary)] border-2 border-[var(--border-color)] flex items-center justify-center text-xl font-bold">
              👨‍💻
            </div>
            <div>
              <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)]">
                CHAT WITH @{targetUsername}
              </h2>
              <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                ONLINE & AVAILABLE FOR FOCUS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleFocusInvite}
              disabled={inviteSent}
              className={`px-3 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 transition-all ${
                inviteSent ? 'bg-amber-500 text-black' : 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{inviteSent ? 'Invite Sent' : 'Invite To Focus'}</span>
            </button>

            <button
              onClick={inCall ? handleEndCall : handleStartCall}
              className={`px-3 py-2 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 ${
                inCall ? 'bg-red-600 text-white' : 'bg-[var(--card-bg)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{inCall ? 'End WebRTC Call' : 'WebRTC Call'}</span>
            </button>
          </div>
        </div>

        {/* WebRTC Video Call Grid if Active */}
        {inCall && (
          <div className="p-4 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] mb-6 text-center">
            <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)] block mb-2">
              WEBRTC PEER CALL ACTIVE (STUN: stun.l.google.com:19302)
            </span>
            <div className="grid grid-cols-2 gap-4 h-48 bg-black border-2 border-[var(--border-color)] p-2">
              <div className="bg-zinc-800 flex items-center justify-center font-mono text-xs text-white">
                You (Local Video)
              </div>
              <div className="bg-zinc-900 flex items-center justify-center font-mono text-xs text-white">
                @{targetUsername} (Peer Stream)
              </div>
            </div>
          </div>
        )}

        {/* Message History Display */}
        <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] h-96 overflow-y-auto space-y-4 mb-4 flex flex-col justify-end">
          {chatMessages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`max-w-md p-3 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] ${
                  isMe
                    ? 'ml-auto bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                    : 'mr-auto bg-[var(--bg-primary)] text-[var(--text-primary)]'
                }`}
              >
                <p>{msg.text}</p>
                <span className="block font-mono text-[9px] opacity-75 mt-1 text-right">
                  {msg.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* Chat Input Form */}
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Type a direct message to @${targetUsername}...`}
            className="flex-1 p-3 font-mono text-sm bg-[var(--card-bg)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] outline-none text-[var(--text-primary)] font-bold uppercase"
          />
          <button
            type="submit"
            className="px-6 py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center gap-2"
          >
            <Send className="w-5 h-5" />
            <span>SEND</span>
          </button>
        </form>

      </main>

      <Footer />
    </div>
  );
}
