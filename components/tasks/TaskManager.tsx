'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { CheckSquare, Plus, Trash2, Tag, Target, CheckCircle2, Download, AlertCircle, Play } from 'lucide-react';

export const TaskManager: React.FC = () => {
  const {
    tasks,
    addTask,
    toggleTaskCompleted,
    deleteTask,
    activeTaskId,
    setActiveTask,
    focusHistory,
  } = useAppStore();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
  const [tag, setTag] = useState('Design');
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(2);
  const [notes, setNotes] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETED'>('ALL');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      priority,
      tag: tag.trim() || 'General',
      estimatedPomodoros: Math.max(1, estimatedPomodoros),
      notes: notes.trim(),
    });
    setTitle('');
    setNotes('');
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'ACTIVE') return !t.completed;
    if (filter === 'COMPLETED') return t.completed;
    return true;
  });

  // Export Focus Data to CSV
  const exportCSV = () => {
    const headers = ['Timestamp', 'DurationMinutes', 'Mode', 'TaskTitle'];
    const rows = focusHistory.map((h) => [
      h.timestamp,
      h.durationMinutes,
      h.mode,
      `"${h.taskTitle || ''}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `chronoform_focus_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Focus Data to JSON
  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ tasks, focusHistory }, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `chronoform_backup_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-8 p-6 bg-[var(--card-bg)] border-4 border-[var(--border-color)] shadow-[8px_8px_0px_var(--border-color)]">
      
      {/* Header & Export Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[var(--border-color)] pb-4 mb-6 gap-4">
        <div>
          <h2 className="font-bebas text-3xl tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-2">
            <CheckSquare className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>CONSTRUCTIVIST TASK MACHINE</span>
          </h2>
          <p className="font-mono text-xs text-[var(--text-primary)] opacity-80 uppercase">
            Organize high-priority tasks and assign estimated Pomodoros.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="px-3 py-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportJSON}
            className="px-3 py-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--accent-secondary)] hover:text-[var(--bg-primary)] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_var(--border-color)] flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Task Creation Form */}
      <form onSubmit={handleCreateTask} className="mb-8 p-4 bg-[var(--bg-primary)] border-3 border-[var(--border-color)] shadow-[4px_4px_0px_var(--border-color)] space-y-4">
        <h3 className="font-bebas text-xl uppercase tracking-wider text-[var(--text-primary)]">
          + Add New Constructivist Task
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <label className="block font-mono text-[10px] font-bold uppercase mb-1">Task Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Build Portfolio Website Framework"
              className="w-full p-2.5 font-mono text-sm bg-[var(--card-bg)] border-2 border-[var(--border-color)] outline-none focus:border-[var(--accent-primary)] text-[var(--text-primary)]"
              required
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase mb-1">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="w-full p-2.5 font-mono text-sm bg-[var(--card-bg)] border-2 border-[var(--border-color)] outline-none focus:border-[var(--accent-primary)] text-[var(--text-primary)] uppercase font-bold"
            >
              <option value="HIGH">High Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="LOW">Low Priority</option>
            </select>
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase mb-1">Est. Pomodoros (🍅)</label>
            <input
              type="number"
              min="1"
              max="20"
              value={estimatedPomodoros}
              onChange={(e) => setEstimatedPomodoros(parseInt(e.target.value) || 1)}
              className="w-full p-2.5 font-mono text-sm bg-[var(--card-bg)] border-2 border-[var(--border-color)] outline-none focus:border-[var(--accent-primary)] text-[var(--text-primary)] font-bold text-center"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 border-3 border-[var(--border-color)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-anton text-lg uppercase tracking-wider shadow-[4px_4px_0px_var(--border-color)] hover:bg-[var(--accent-secondary)] flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>CREATE TASK</span>
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        {(['ALL', 'ACTIVE', 'COMPLETED'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 font-mono text-xs font-extrabold uppercase border-2 border-[var(--border-color)] shadow-[2px_2px_0px_var(--border-color)] transition-all ${
              filter === f
                ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                : 'bg-[var(--bg-primary)] hover:bg-[var(--card-bg)] text-[var(--text-primary)]'
            }`}
          >
            {f} Tasks
          </button>
        ))}
      </div>

      {/* Task Item List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center bg-[var(--bg-primary)] border-2 border-[var(--border-color)] font-mono text-xs uppercase opacity-70">
            No tasks found in this view. Create one above!
          </div>
        ) : (
          filteredTasks.map((t) => {
            const isActive = activeTaskId === t.id;
            return (
              <div
                key={t.id}
                className={`p-4 border-3 border-[var(--border-color)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                  t.completed
                    ? 'bg-[var(--bg-primary)] opacity-60'
                    : isActive
                    ? 'bg-[var(--accent-tertiary)] border-[var(--border-color)] shadow-[6px_6px_0px_var(--border-color)]'
                    : 'bg-[var(--bg-primary)] hover:bg-[var(--card-bg)] shadow-[3px_3px_0px_var(--border-color)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleTaskCompleted(t.id)}
                    className={`mt-0.5 p-1 border-2 border-[var(--border-color)] ${
                      t.completed ? 'bg-emerald-600 text-white' : 'bg-[var(--card-bg)]'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>

                  <div>
                    <h4 className={`font-mono text-base font-bold uppercase ${t.completed ? 'line-through' : ''}`}>
                      {t.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1 font-mono text-[10px] font-bold">
                      <span className="px-2 py-0.5 border border-[var(--border-color)] bg-[var(--card-bg)] uppercase">
                        {t.tag}
                      </span>
                      <span
                        className={`px-2 py-0.5 border border-[var(--border-color)] uppercase ${
                          t.priority === 'HIGH'
                            ? 'bg-red-500 text-white'
                            : t.priority === 'MEDIUM'
                            ? 'bg-amber-400 text-black'
                            : 'bg-emerald-400 text-black'
                        }`}
                      >
                        {t.priority}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3 text-[var(--accent-primary)]" />
                        🍅 {t.completedPomodoros} / {t.estimatedPomodoros} Pomodoros
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {!t.completed && (
                    <button
                      onClick={() => setActiveTask(isActive ? null : t.id)}
                      className={`px-3 py-1.5 border-2 border-[var(--border-color)] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--border-color)] flex items-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                          : 'bg-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isActive ? 'Active Focus' : 'Focus On This'}</span>
                    </button>
                  )}
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="p-1.5 border-2 border-[var(--border-color)] bg-red-500 text-white hover:bg-red-700 shadow-[2px_2px_0px_var(--border-color)]"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
