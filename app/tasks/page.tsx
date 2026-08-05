'use client';

import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { TaskManager } from '@/components/tasks/TaskManager';
import { Footer } from '@/components/footer/Footer';
import { useAppStore } from '@/lib/store';

export default function TasksPage() {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen theme-${theme} flex flex-col justify-between`}>
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <TaskManager />
      </main>

      <Footer />
    </div>
  );
}
