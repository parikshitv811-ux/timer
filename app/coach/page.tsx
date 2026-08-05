'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Bot, Sparkles, Zap, Calendar, Award, RefreshCw, CheckCircle2 } from 'lucide-react';
import { generateAIFocusInsight } from '@/lib/aiCoachEngine';

export default function AICoachPage() {
  const {
    theme,
    aiRequestsUsedToday,
    aiRecommendation,
    aiWeeklyReport,
    requestAIAnalysis,
    completedSessions,
    focusHistory,
  } = useAppStore();

  const insight = generateAIFocusInsight(focusHistory.length, completedSessions);

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
              <Bot className="w-10 h-10" />
              <span>AI FOCUS COACH & ANALYTICS</span>
            </h1>
            <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
              Personalized AI analysis evaluating your focus cycles, peak cognitive energy hours, and task velocity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-current bg-[var(--bg-primary)] text-[var(--accent-primary)] shadow-[2px_2px_0px_var(--border-color)]">
              Quota: {5 - aiRequestsUsedToday} / 5 Free Requests Today
            </span>
            <button
              onClick={requestAIAnalysis}
              disabled={aiRequestsUsedToday >= 5}
              className="px-4 py-2 border-3 border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-tertiary)] disabled:opacity-50 font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_var(--border-color)] flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Analyze My Focus</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Main AI Daily Recommendation Box */}
          <div className="lg:col-span-2 p-8 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
            <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-4 mb-6">
              <h2 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
                <Sparkles className="w-7 h-7 text-[var(--accent-primary)]" />
                <span>DAILY AI RECOMMENDATION</span>
              </h2>
              <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)]">
                AI ENGINE ONLINE
              </span>
            </div>

            <div className="p-6 bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)] mb-6">
              <span className="font-mono text-xs font-extrabold uppercase text-[var(--accent-primary)] block mb-2">
                COGNITIVE ENERGY & TASK STRATEGY
              </span>
              <p className="font-bebas text-2xl sm:text-3xl text-[var(--text-primary)] tracking-wide uppercase leading-snug">
                "{aiRecommendation || insight.dailyRecommendation}"
              </p>
            </div>

            {/* AI Actionable Tips */}
            <h3 className="font-bebas text-2xl tracking-wider uppercase text-[var(--text-primary)] mb-3">
              ACTIONABLE INSIGHTS & TACTICS
            </h3>
            <div className="space-y-3">
              {insight.tips.map((tip, idx) => (
                <div key={idx} className="p-3 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                  <p className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Weekly Analytical Report */}
          <div className="p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center border-b-4 border-[var(--border-color)] pb-3 mb-4">
                <h3 className="font-bebas text-2xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
                  <Award className="w-6 h-6 text-[var(--accent-primary)]" />
                  <span>WEEKLY PERFORMANCE REPORT</span>
                </h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent-primary)] block mb-1">
                    FOCUS EFFICIENCY SCORE
                  </span>
                  <div className="font-bebas text-5xl font-bold text-[var(--text-primary)]">
                    {insight.focusScore} <span className="text-xl">/ 100</span>
                  </div>
                </div>

                <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent-primary)] block mb-1">
                    STRONGEST FOCUS DAY
                  </span>
                  <div className="font-bebas text-3xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-[var(--accent-primary)]" />
                    <span>{aiWeeklyReport.strongestDay || insight.strongestDay}</span>
                  </div>
                </div>

                <div className="p-4 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent-primary)] block mb-1">
                    WEEKLY SUMMARY
                  </span>
                  <p className="font-mono text-xs font-bold uppercase leading-relaxed text-[var(--text-primary)]">
                    {aiWeeklyReport.summary || insight.weeklySummary}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={requestAIAnalysis}
              className="w-full mt-6 py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5 fill-current" />
              <span>RE-RUN AI COACH ANALYSIS</span>
            </button>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
