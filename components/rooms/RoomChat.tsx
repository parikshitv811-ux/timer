'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Send, MessageSquare, Smile } from 'lucide-react';

export const RoomChat: React.FC = () => {
  const { roomMessages, sendRoomMessage } = useAppStore();
  const [content, setContent] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    sendRoomMessage(content.trim());
    setContent('');
  };

  const handleEmojiClick = (emoji: string) => {
    sendRoomMessage(emoji);
  };

  return (
    <div className="w-full bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] p-4 flex flex-col h-[400px]">
      
      {/* Chat Header */}
      <div className="flex justify-between items-center border-b-3 border-[var(--border-color)] pb-2 mb-3">
        <h4 className="font-bebas text-xl tracking-wider uppercase text-[var(--text-primary)] flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[var(--accent-primary)]" />
          <span>ROOM LIVE DISCUSSION</span>
        </h4>
        <span className="font-mono text-[10px] font-bold uppercase text-[var(--text-primary)] opacity-70">
          SILENT COWORKING CHAT
        </span>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 mb-3">
        {roomMessages.map((msg) => (
          <div key={msg.id} className="p-2 bg-[var(--card-bg)] border border-[var(--border-color)]">
            <div className="flex justify-between items-center mb-0.5 font-mono text-[10px] font-bold">
              <span className="text-[var(--accent-primary)] uppercase">{msg.senderName}</span>
              <span className="opacity-60">{msg.timestamp}</span>
            </div>
            <p className="font-mono text-xs text-[var(--text-primary)] font-bold">
              {msg.content}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Emoji Bar */}
      <div className="flex gap-2 mb-3 border-t-2 border-b-2 border-[var(--border-color)] py-1.5 overflow-x-auto">
        {['🍅', '🔥', '☕', '👏', '💪', '🎯', '🚀', '🧠'].map((emoji) => (
          <button
            key={emoji}
            onClick={() => handleEmojiClick(emoji)}
            className="p-1 border border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-tertiary)] font-mono text-base shrink-0"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share encouragement or focus goal..."
          className="flex-1 p-2 font-mono text-xs bg-[var(--card-bg)] border-2 border-[var(--border-color)] text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] font-bold"
        />
        <button
          type="submit"
          className="px-4 py-2 border-2 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent-secondary)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </form>

    </div>
  );
};
