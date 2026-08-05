'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Shield, Check, AlertTriangle, FileText, Lock, CheckCircle2 } from 'lucide-react';

export default function DisclaimerPage() {
  const { theme } = useAppStore();
  const [accepted, setAccepted] = useState(false);

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Header Poster Banner */}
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
            Please read these terms carefully before participating in ChronoForm virtual focus rooms, video coworking, direct messaging, and community features.
          </p>
        </div>

        {/* 15 Legal Notice Sections */}
        <div className="space-y-6 text-[var(--text-primary)]">
          
          {/* Section 1 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              1. GENERAL PURPOSE OF THE PLATFORM
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              ChronoForm is provided as a productivity and social focus tool created for personal time management, focus sessions, virtual coworking, and community learning. ChronoForm does not guarantee increased productivity, academic or professional success, or specific financial outcomes. Results vary from person to person.
            </p>
          </div>

          {/* Section 2 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              2. USER GENERATED CONTENT
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90 mb-2">
              ChronoForm allows users to create, share, upload, or communicate through profiles, messages, focus rooms, comments, usernames, images, and audio/video channels.
            </p>
            <p className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)]">
              Users are solely responsible for their own actions, words, uploaded content, and interactions with other users.
            </p>
          </div>

          {/* Section 3 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              3. USER INTERACTIONS AND ONLINE COMMUNICATION
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users understand that online identities may not always represent real-world identities. Users should exercise caution, avoid sharing sensitive personal data, passwords, or financial details with strangers, and are responsible for deciding who they communicate with.
            </p>
          </div>

          {/* Section 4 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              4. VIDEO, AUDIO AND CAMERA FEATURES
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Camera access requires explicit user permission. Users control when cameras and microphones are enabled. Users must not record, capture, or distribute another person's video or audio stream without express consent.
            </p>
          </div>

          {/* Section 5 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              5. SAFETY AND PRIVACY
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Users must protect their account credentials and report suspicious or harmful behavior. While moderation tools are provided, no online platform can guarantee complete protection against all risks.
            </p>
          </div>

          {/* Section 6 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              6. THIRD PARTY SERVICES
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              ChronoForm integrates authentication, database, cloud hosting, and WebRTC STUN/TURN infrastructure operated by independent providers according to their own terms.
            </p>
          </div>

          {/* Section 7 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              7. NO PROFESSIONAL ADVICE
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              Information provided through ChronoForm or the AI Focus Coach does not constitute medical, mental health, educational, or financial consultation.
            </p>
          </div>

          {/* Section 8 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)]">
            <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              8. PRODUCTIVITY AND HEALTH DISCLAIMER
            </h2>
            <p className="font-mono text-xs leading-relaxed opacity-90">
              ChronoForm encourages healthy work routines. Users should take appropriate physical breaks and avoid excessive screen time.
            </p>
          </div>

          {/* Section 9 to 15 */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] space-y-4">
            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">9. ACCOUNT TERMINATION</h3>
              <p className="font-mono text-xs opacity-90">ChronoForm reserves the right to suspend accounts or restrict access in cases involving harassment, abuse, or platform misuse.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">10. PLATFORM AVAILABILITY</h3>
              <p className="font-mono text-xs opacity-90">The platform is provided on an "as available" basis without guarantees of continuous uninterrupted access.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">11. EXPERIMENTAL PROJECT NOTICE</h3>
              <p className="font-mono text-xs opacity-90">ChronoForm includes experimental community, WebRTC, and AI features that may evolve or update over time.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">12. LIMITATION OF LIABILITY & INDEMNIFICATION</h3>
              <p className="font-mono text-xs opacity-90">To the maximum extent permitted by law, ChronoForm and its developers are not liable for user misconduct, lost data, or missed deadlines.</p>
            </div>

            <div>
              <h3 className="font-bebas text-xl uppercase text-[var(--accent-primary)]">13. ACCEPTANCE OF RISK & REPORTING</h3>
              <p className="font-mono text-xs opacity-90">By accessing ChronoForm, you voluntarily accept these terms and agree to use the platform responsibly.</p>
            </div>
          </div>

        </div>

        {/* Acceptance Confirmation Box */}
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
