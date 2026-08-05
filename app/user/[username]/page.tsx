'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { User, UserPlus, MessageSquare, Play, Flame, Award, Clock, Globe, Target, CheckCircle2, Shield } from 'lucide-react';

export default function UserProfilePage() {
  const params = useParams();
  const router = useRouter();
  const rawUsername = (params.username as string) || '';
  const username = rawUsername.replace(/^%40|^@/, ''); // Strip leading @ or %40 if present

  const {
    username: myUsername,
    sendFriendRequest,
    sendFocusInvite,
    theme,
  } = useAppStore();

  const [requestSent, setRequestSent] = useState(false);
  const [inviteSent, setInviteSent] = useState(false);

  // Profile Mock Lookup (Fallback for seed data / real API)
  const isMe = username.toLowerCase() === myUsername.toLowerCase();
  
  const userData = {
    username: username || 'codingrahul',
    name: username.toLowerCase() === 'alexdesigner' ? 'Alex Miller' : 'Rahul Sharma',
    avatar: username.toLowerCase() === 'alexdesigner' ? '👩‍🎨' : '👨‍💻',
    country: username.toLowerCase() === 'alexdesigner' ? 'United States 🇺🇸' : 'India 🇮🇳',
    studyCategory: username.toLowerCase() === 'alexdesigner' ? 'UI/UX & Product Design' : 'Computer Science Engineering',
    currentGoal: username.toLowerCase() === 'alexdesigner' ? 'Building Brutalist Web Applications' : 'Preparing for GATE Exam 2026',
    bio: username.toLowerCase() === 'alexdesigner'
      ? 'Passionate about typography, experimental grid layouts, and deep focus.'
      : 'CS Student specializing in system architecture, algorithmic focus, and GATE preparation.',
    streakDays: username.toLowerCase() === 'alexdesigner' ? 28 : 14,
    pomodorosCount: username.toLowerCase() === 'alexdesigner' ? 94 : 52,
    totalHours: username.toLowerCase() === 'alexdesigner' ? 39.5 : 21.5,
  };

  const handleAddFriend = () => {
    sendFriendRequest(userData.username);
    setRequestSent(true);
  };

  const handleFocusInvite = () => {
    sendFocusInvite(userData.username);
    setInviteSent(true);
  };

  const handleOpenDM = () => {
    router.push(`/messages/${userData.username}`);
  };

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Profile Card Header */}
        <div className="p-8 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b-4 border-[var(--border-color)]">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-[var(--accent-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex items-center justify-center text-4xl select-none">
                {userData.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-anton text-3xl sm:text-4xl uppercase tracking-tight text-[var(--text-primary)]">
                    {userData.name}
                  </h1>
                  <span className="font-mono text-xs font-extrabold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--accent-tertiary)] text-[var(--border-color)]">
                    @{userData.username}
                  </span>
                </div>
                <p className="font-mono text-xs font-bold text-[var(--accent-primary)] uppercase mt-0.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{userData.country} • {userData.studyCategory}</span>
                </p>
              </div>
            </div>

            {/* Profile Action Buttons */}
            {!isMe && (
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <button
                  onClick={handleAddFriend}
                  disabled={requestSent}
                  className={`px-4 py-2.5 border-3 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5 transition-all ${
                    requestSent
                      ? 'bg-emerald-600 text-white cursor-default'
                      : 'bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent-secondary)]'
                  }`}
                >
                  {requestSent ? <CheckCircle2 className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  <span>{requestSent ? 'Request Sent' : 'Add Friend'}</span>
                </button>

                <button
                  onClick={handleOpenDM}
                  className="px-4 py-2.5 border-3 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                <button
                  onClick={handleFocusInvite}
                  disabled={inviteSent}
                  className={`px-4 py-2.5 border-3 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5 transition-all ${
                    inviteSent
                      ? 'bg-amber-500 text-black cursor-default'
                      : 'bg-[var(--accent-tertiary)] text-[var(--border-color)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{inviteSent ? 'Invite Sent' : 'Invite To Focus'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Current Goal & Bio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)]">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[var(--accent-primary)] block mb-1 flex items-center gap-1">
                <Target className="w-3.5 h-3.5" />
                CURRENT PRIMARY GOAL
              </span>
              <p className="font-mono text-sm font-bold uppercase text-[var(--text-primary)]">
                {userData.currentGoal}
              </p>
            </div>

            <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-[3px_3px_0px_var(--border-color)]">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[var(--accent-primary)] block mb-1">
                BIOGRAPHY & INTERESTS
              </span>
              <p className="font-mono text-xs text-[var(--text-primary)]">
                {userData.bio}
              </p>
            </div>
          </div>

        </div>

        {/* User Focus Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] text-center">
            <Flame className="w-8 h-8 text-[var(--accent-primary)] mx-auto mb-2" />
            <span className="font-anton text-4xl uppercase text-[var(--text-primary)] block">
              {userData.streakDays} DAYS
            </span>
            <span className="font-mono text-xs font-bold uppercase opacity-80">
              CURRENT FOCUS STREAK
            </span>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] text-center">
            <Award className="w-8 h-8 text-[var(--accent-primary)] mx-auto mb-2" />
            <span className="font-anton text-4xl uppercase text-[var(--text-primary)] block">
              {userData.pomodorosCount} 🍅
            </span>
            <span className="font-mono text-xs font-bold uppercase opacity-80">
              COMPLETED POMODOROS
            </span>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] text-center">
            <Clock className="w-8 h-8 text-[var(--accent-primary)] mx-auto mb-2" />
            <span className="font-anton text-4xl uppercase text-[var(--text-primary)] block">
              {userData.totalHours} HRS
            </span>
            <span className="font-mono text-xs font-bold uppercase opacity-80">
              ACCUMULATED DEEP WORK
            </span>
          </div>
        </div>

        {/* Shareable Profile URL Badge */}
        <div className="p-4 bg-[var(--card-bg)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] flex items-center justify-between gap-4 font-mono text-xs font-bold uppercase">
          <span>SHAREABLE PROFILE LINK:</span>
          <code className="px-3 py-1 bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--accent-primary)]">
            chronoform.com/user/@{userData.username}
          </code>
        </div>

      </main>

      <Footer />
    </div>
  );
}
