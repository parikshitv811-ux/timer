'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Shield, Check, CheckCircle2 } from 'lucide-react';

export default function DisclaimerPage() {
  const { theme } = useAppStore();
  const [accepted, setAccepted] = useState(false);

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Header Banner */}
        <div className="p-8 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          <div className="flex items-center justify-between border-b-4 border-current pb-4 mb-4">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest px-2 py-0.5 bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-current">
              [LEGAL & USER RESPONSIBILITY NOTICE]
            </span>
            <span className="font-mono text-xs font-bold uppercase">
              LAST UPDATED: 2026 EDITION
            </span>
          </div>
          <h1 className="font-anton text-4xl sm:text-6xl uppercase tracking-tight leading-none mb-2">
            CHRONOFORM DISCLAIMER & USER RESPONSIBILITY NOTICE
          </h1>
          <p className="font-mono text-xs uppercase font-bold opacity-90 max-w-3xl">
            Welcome to ChronoForm. ChronoForm is a productivity, focus, collaboration, and community platform designed to help users manage focused work sessions, organize tasks, build productivity habits, and optionally interact with other users. By accessing, creating an account, or using ChronoForm, you acknowledge that you have read, understood, and agreed to the following terms, limitations, and responsibilities.
          </p>
        </div>

        {/* 15 Legal Sections */}
        <div className="space-y-6 text-[var(--text-primary)]">
          
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              1. PLATFORM PURPOSE
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              ChronoForm is provided as a productivity and community tool. The platform may include features such as Pomodoro timers, focus sessions, productivity tracking, task management, virtual coworking, community interactions, messaging features, audio environments, and AI-assisted productivity features. ChronoForm does not guarantee increased productivity, better academic performance, professional success, financial improvement, or achievement of any specific goal.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              2. USER RESPONSIBILITY
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users are fully responsible for their account activity, communications, uploaded content, interactions with other users, and decisions while using the platform. Users agree not to use ChronoForm for illegal activities, harassment, abuse, threats, fraud, or unauthorized sharing of personal information.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              3. USER GENERATED CONTENT
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users retain responsibility for all content they create, upload, or share through profiles, messages, images, focus room activity, or audio/video channels. ChronoForm does not guarantee that user content is accurate, complete, reliable, safe, appropriate, or legal.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              4. COMMUNITY AND USER INTERACTIONS
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users understand that online identities may not always represent real-world identities. Users should use personal judgment when interacting online and avoid sharing passwords, financial information, or private documents. ChronoForm is not responsible for personal disagreements, misunderstandings, or offline interactions.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              5. VIDEO, AUDIO AND COMMUNICATION FEATURES
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Video calls and audio communication require explicit permissions. Users are responsible for protecting their privacy, respecting other users, and following applicable laws. Users must not record others without permission or share private conversations without consent.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              6. PRIVACY AND SECURITY
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users are responsible for maintaining account security, using secure passwords, and avoiding account sharing. No online platform can guarantee complete protection from data breaches or technical failures.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              7. THIRD-PARTY SERVICES
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              ChronoForm relies on third-party authentication, database, cloud hosting, analytics, and WebRTC STUN providers. ChronoForm is not responsible for third-party service outages or failures outside reasonable control.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              8. AI FEATURES DISCLAIMER
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              AI-generated suggestions, recommendations, and productivity insights are provided for assistance purposes only. Users should apply their own judgment and not rely on AI output as professional advice.
            </p>
          </div>

          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] space-y-4">
            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">9. HEALTH AND PRODUCTIVITY DISCLAIMER</h3>
              <p className="font-mono text-xs opacity-90">ChronoForm encourages healthy productivity habits. Users should take appropriate breaks and avoid excessive screen time. ChronoForm does not provide medical or mental health advice.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">10. PLATFORM AVAILABILITY</h3>
              <p className="font-mono text-xs opacity-90">ChronoForm is provided on an "as available" basis without guarantees of continuous uninterrupted access.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">11. EXPERIMENTAL FEATURES</h3>
              <p className="font-mono text-xs opacity-90">Experimental community, WebRTC, and AI features are used at user discretion and may evolve over time.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">12. LIMITATION OF LIABILITY & 13. INDEMNIFICATION</h3>
              <p className="font-mono text-xs opacity-90">To the maximum extent permitted by law, ChronoForm and its developers are not liable for user actions, content, lost data, or missed deadlines. Users agree to protect and hold harmless ChronoForm from platform misuse.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">14. ACCEPTANCE OF RISK & 15. REPORTING</h3>
              <p className="font-mono text-xs opacity-90">Users voluntarily accept online platform risks and should report abuse or security issues through official channels.</p>
            </div>
          </div>

        </div>

        {/* Confirmation Footer Box */}
        <div className="my-8 p-6 bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[var(--accent-primary)] shrink-0" />
            <div>
              <h4 className="font-bebas text-2xl uppercase tracking-wider text-[var(--text-primary)]">
                USER TERMS ACKNOWLEDGMENT
              </h4>
              <p className="font-mono text-xs text-[var(--text-primary)] font-bold uppercase">
                Focus. Create. Ignore Noise. © ChronoForm
              </p>
            </div>
          </div>

          <button
            onClick={() => setAccepted(true)}
            className={`px-6 py-3 border-3 border-[var(--border-color)] font-anton text-xl uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2 transition-all ${
              accepted
                ? 'bg-emerald-600 text-white'
                : 'bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent-secondary)]'
            }`}
          >
            {accepted ? <CheckCircle2 className="w-6 h-6" /> : <Check className="w-6 h-6" />}
            <span>{accepted ? 'TERMS ACCEPTED' : 'I ACCEPT THE TERMS'}</span>
          </button>
        </div>

      </main>

      <Footer />
    </div>
  );
}
