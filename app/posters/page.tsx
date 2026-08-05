'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { PosterCanvasExporter } from '@/components/posters/PosterCanvasExporter';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';
import { Image as ImageIcon } from 'lucide-react';

export default function PostersPage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {/* Banner */}
        <div className="p-6 bg-[var(--accent-primary)] text-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)] mb-8">
          <h1 className="font-anton text-4xl sm:text-5xl uppercase tracking-wider flex items-center gap-3">
            <ImageIcon className="w-10 h-10" />
            <span>AUTOMATIC DAILY FOCUS POSTER GENERATOR</span>
          </h1>
          <p className="font-mono text-xs uppercase font-bold mt-1 opacity-90">
            Generate and export daily museum-grade Constructivist posters infused with your productivity output.
          </p>
        </div>

        {/* Multi-Format Canvas Exporter */}
        <PosterCanvasExporter />

      </main>

      <Footer />
    </div>
  );
}
