import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { soundEngine } from './audioEngine';
import { TIMER_PRESETS } from './presets';

export type TimerMode = 'WORK' | 'BREAK' | 'READY';
export type ThemeName = 'constructivism' | 'retro70s' | 'brutalist' | 'minimalDark' | 'paperPoster' | 'swiss' | 'experimental' | 'light';

export interface TaskItem {
  id: string;
  title: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  tag: string;
  notes?: string;
  estimatedCycles: number;
  completedCycles: number;
  completed: boolean;
  createdAt: string;
}

export interface FocusSessionRecord {
  id: string;
  timestamp: string;
  durationMinutes: number;
  mode: string;
  taskTitle?: string;
}

interface AppState {
  // Theme & Layout
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  isFullscreen: boolean;
  setFullscreen: (fullscreen: boolean) => void;
  isIdleScreensaver: boolean;
  setIdleScreensaver: (idle: boolean) => void;

  // Timer Core
  mode: TimerMode;
  timeRemaining: number;
  initialDuration: number;
  isRunning: boolean;
  loopMode: boolean;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  completedSessions: number;
  activePresetId: string;
  activeTaskId: string | null;

  // Audio Settings
  alarmSound: 'bell' | 'chime' | 'click' | 'digital';
  alarmVolume: number;
  isMuted: boolean;
  ambientVolumes: Record<string, number>;

  // Tasks & Analytics
  tasks: TaskItem[];
  focusHistory: FocusSessionRecord[];

  // Actions
  setMode: (mode: TimerMode) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
  selectPreset: (presetId: string) => void;
  setCustomDuration: (minutes: number) => void;
  skipSession: () => void;
  toggleLoopMode: () => void;
  toggleAutoStartBreaks: () => void;
  toggleAutoStartWork: () => void;
  setAlarmSound: (sound: 'bell' | 'chime' | 'click' | 'digital') => void;
  toggleMute: () => void;
  setAmbientVolume: (soundId: string, volume: number) => void;

  // Task Actions
  addTask: (task: Omit<TaskItem, 'id' | 'createdAt' | 'completedCycles' | 'completed'>) => void;
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;
  setActiveTask: (id: string | null) => void;

  // Analytics Export/Import
  logCompletedSession: (durationMinutes: number, mode: string) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'constructivism',
      setTheme: (theme) => set({ theme }),
      isCommandPaletteOpen: false,
      setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
      isFullscreen: false,
      setFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
      isIdleScreensaver: false,
      setIdleScreensaver: (idle) => set({ isIdleScreensaver: idle }),

      mode: 'WORK',
      timeRemaining: 25 * 60,
      initialDuration: 25 * 60,
      isRunning: false,
      loopMode: false,
      autoStartBreaks: true,
      autoStartWork: false,
      completedSessions: 0,
      activePresetId: 'classic',
      activeTaskId: null,

      alarmSound: 'bell',
      alarmVolume: 0.8,
      isMuted: false,
      ambientVolumes: {},

      tasks: [
        {
          id: 't-1',
          title: 'Design Constructivist Layout Framework',
          priority: 'HIGH',
          tag: 'Design',
          notes: 'Giant kinetic typography and bold geometric composition',
          estimatedCycles: 3,
          completedCycles: 1,
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 't-2',
          title: 'Synthesize Web Audio Ambient Channels',
          priority: 'MEDIUM',
          tag: 'Audio',
          notes: 'Rain, Vinyl crackle, and Ocean waves synth generator',
          estimatedCycles: 2,
          completedCycles: 2,
          completed: true,
          createdAt: new Date().toISOString(),
        },
      ],

      focusHistory: [
        {
          id: 'h-1',
          timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
          durationMinutes: 25,
          mode: 'WORK',
          taskTitle: 'Synthesize Web Audio Ambient Channels',
        },
        {
          id: 'h-2',
          timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
          durationMinutes: 50,
          mode: 'WORK',
          taskTitle: 'Design Constructivist Layout Framework',
        },
      ],

      setMode: (mode) => {
        const state = get();
        let duration = 25 * 60;
        if (mode === 'BREAK') {
          const currentPreset = TIMER_PRESETS.find((p) => p.id === state.activePresetId);
          duration = (currentPreset ? currentPreset.breakMinutes : 5) * 60;
        } else if (mode === 'WORK') {
          const currentPreset = TIMER_PRESETS.find((p) => p.id === state.activePresetId);
          duration = (currentPreset ? currentPreset.workMinutes : 25) * 60;
        }
        set({ mode, timeRemaining: duration, initialDuration: duration, isRunning: false });
      },

      startTimer: () => set({ isRunning: true }),
      pauseTimer: () => set({ isRunning: false }),
      resetTimer: () => {
        const state = get();
        set({ timeRemaining: state.initialDuration, isRunning: false });
      },

      tickTimer: () => {
        const state = get();
        if (!state.isRunning) return;

        if (state.timeRemaining <= 1) {
          // Alarm sound trigger
          soundEngine.playAlarm(state.alarmSound);

          const isWorkDone = state.mode === 'WORK';
          const newCompleted = isWorkDone ? state.completedSessions + 1 : state.completedSessions;

          if (isWorkDone) {
            state.logCompletedSession(Math.round(state.initialDuration / 60), 'WORK');
            if (state.activeTaskId) {
              set((s) => ({
                tasks: s.tasks.map((t) =>
                  t.id === s.activeTaskId ? { ...t, completedCycles: t.completedCycles + 1 } : t
                ),
              }));
            }
          }

          let nextMode: TimerMode = isWorkDone ? 'BREAK' : 'WORK';
          const preset = TIMER_PRESETS.find((p) => p.id === state.activePresetId);
          const nextDuration = (isWorkDone ? (preset ? preset.breakMinutes : 5) : (preset ? preset.workMinutes : 25)) * 60;
          const shouldAutoStart = isWorkDone ? state.autoStartBreaks : state.autoStartWork;

          set({
            mode: nextMode,
            timeRemaining: nextDuration,
            initialDuration: nextDuration,
            completedSessions: newCompleted,
            isRunning: shouldAutoStart || state.loopMode,
          });
        } else {
          set({ timeRemaining: state.timeRemaining - 1 });
        }
      },

      selectPreset: (presetId) => {
        const preset = TIMER_PRESETS.find((p) => p.id === presetId);
        if (!preset) return;
        const durationSec = preset.workMinutes * 60;
        set({
          activePresetId: presetId,
          mode: 'WORK',
          timeRemaining: durationSec,
          initialDuration: durationSec,
          isRunning: false,
        });
      },

      setCustomDuration: (minutes) => {
        const durationSec = Math.max(1, Math.min(minutes * 60, 24 * 3600));
        set({
          activePresetId: 'custom',
          mode: 'WORK',
          timeRemaining: durationSec,
          initialDuration: durationSec,
          isRunning: false,
        });
      },

      skipSession: () => {
        const state = get();
        state.setMode(state.mode === 'WORK' ? 'BREAK' : 'WORK');
      },

      toggleLoopMode: () => set((s) => ({ loopMode: !s.loopMode })),
      toggleAutoStartBreaks: () => set((s) => ({ autoStartBreaks: !s.autoStartBreaks })),
      toggleAutoStartWork: () => set((s) => ({ autoStartWork: !s.autoStartWork })),

      setAlarmSound: (sound) => set({ alarmSound: sound }),
      toggleMute: () => {
        const newMute = !get().isMuted;
        soundEngine.setMute(newMute);
        set({ isMuted: newMute });
      },

      setAmbientVolume: (soundId, volume) => {
        soundEngine.setAmbientVolume(soundId, volume);
        set((s) => ({
          ambientVolumes: { ...s.ambientVolumes, [soundId]: volume },
        }));
      },

      addTask: (taskData) => {
        const newTask: TaskItem = {
          ...taskData,
          id: `t-${Date.now()}`,
          completedCycles: 0,
          completed: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ tasks: [newTask, ...s.tasks] }));
      },

      toggleTaskCompleted: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),

      deleteTask: (id) =>
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          activeTaskId: s.activeTaskId === id ? null : s.activeTaskId,
        })),

      setActiveTask: (id) => set({ activeTaskId: id }),

      logCompletedSession: (durationMinutes, mode) => {
        const state = get();
        const activeTask = state.tasks.find((t) => t.id === state.activeTaskId);
        const record: FocusSessionRecord = {
          id: `h-${Date.now()}`,
          timestamp: new Date().toISOString(),
          durationMinutes,
          mode,
          taskTitle: activeTask?.title,
        };
        set((s) => ({ focusHistory: [record, ...s.focusHistory] }));
      },

      clearHistory: () => set({ focusHistory: [] }),
    }),
    {
      name: 'chronoform-storage',
      partialize: (state) => ({
        theme: state.theme,
        completedSessions: state.completedSessions,
        alarmSound: state.alarmSound,
        isMuted: state.isMuted,
        loopMode: state.loopMode,
        autoStartBreaks: state.autoStartBreaks,
        autoStartWork: state.autoStartWork,
        tasks: state.tasks,
        focusHistory: state.focusHistory,
      }),
    }
  )
);
