import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { audioManager } from './audio/AudioManager';
import { TIMER_PRESETS } from './presets';

export type PomodoroState = 'IDLE' | 'FOCUS' | 'SHORT_BREAK' | 'LONG_BREAK' | 'COMPLETED';
export type ThemeName = 'constructivism' | 'retro70s' | 'brutalist' | 'minimalDark' | 'paperPoster' | 'swiss' | 'experimental' | 'light';

export interface RoomMemberState {
  id: string;
  name: string;
  avatar: string;
  status: 'FOCUSING' | 'BREAK' | 'IDLE';
  completedPomodoros: number;
  deskNumber?: number;
}

export interface RoomMessage {
  id: string;
  senderName: string;
  content: string;
  timestamp: string;
}

export interface FriendActivity {
  id: string;
  friendName: string;
  avatar: string;
  action: string;
  timestamp: string;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  tag: string;
  notes?: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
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

export interface FriendRequestItem {
  id: string;
  senderUsername: string;
  senderName: string;
  avatar: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
}

export interface FocusInviteItem {
  id: string;
  senderName: string;
  roomId: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
}

interface EcosystemState {
  // User & Social Profile
  username: string;
  displayName: string;
  avatarUrl: string;
  country: string;
  studyCategory: string;
  currentGoal: string;
  streakDays: number;
  dailyGoalPomodoros: number;
  pomodorosCompletedToday: number;
  weeklyFocusHours: number;
  friends: { id: string; name: string; avatar: string; pomodorosToday: number; isOnline: boolean }[];
  friendActivity: FriendActivity[];

  // Social Connections & Invites
  friendRequests: FriendRequestItem[];
  focusInvites: FocusInviteItem[];

  // Theme & Layout
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  isFullscreen: boolean;
  setFullscreen: (fullscreen: boolean) => void;
  isIdleScreensaver: boolean;
  setIdleScreensaver: (idle: boolean) => void;

  // Pomodoro Timer Engine
  pomodoroState: PomodoroState;
  cycleCount: number;
  timeRemaining: number;
  initialDuration: number;
  isRunning: boolean;
  loopMode: boolean;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  completedSessions: number;
  activePresetId: string;
  activeTaskId: string | null;

  // Virtual Focus Rooms & Library
  activeRoomId: string | null;
  currentRoomName: string | null;
  roomMembers: RoomMemberState[];
  roomMessages: RoomMessage[];
  assignedDeskId: number | null;
  isPrivatePresence: boolean;

  // Video Coworking (WebRTC)
  isCameraOn: boolean;
  isMicOn: boolean;
  blurBackground: boolean;

  // Professional Audio Settings
  alarmSound: 'bell' | 'bowl' | 'digital' | 'click' | 'beep';
  alarmVolume: number;
  isMuted: boolean;
  selectedFocusSound: string;
  selectedBreakSound: string;
  ambientVolumes: Record<string, number>;

  // AI Focus Coach
  aiRequestsUsedToday: number;
  aiRecommendation: string;
  aiWeeklyReport: { summary: string; strongestDay: string; focusScore: number };

  // Tasks & Analytics
  tasks: TaskItem[];
  focusHistory: FocusSessionRecord[];

  // Social Actions
  sendFriendRequest: (targetUsername: string) => void;
  acceptFriendRequest: (requestId: string) => void;
  declineFriendRequest: (requestId: string) => void;
  sendFocusInvite: (friendUsername: string) => void;
  acceptFocusInvite: (inviteId: string) => void;
  declineFocusInvite: (inviteId: string) => void;

  // Timer Actions
  setPomodoroState: (state: PomodoroState) => void;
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
  setAlarmSound: (sound: 'bell' | 'bowl' | 'digital' | 'click' | 'beep') => void;
  toggleMute: () => void;
  setAmbientVolume: (soundId: string, volume: number) => void;

  // Room & Library Actions
  joinRoom: (roomId: string, roomName: string) => void;
  leaveRoom: () => void;
  sendRoomMessage: (content: string) => void;
  assignDesk: (deskId: number | null) => void;
  togglePrivatePresence: () => void;
  toggleCamera: () => void;
  toggleMic: () => void;

  // Task Actions
  addTask: (task: Omit<TaskItem, 'id' | 'createdAt' | 'completedPomodoros' | 'completed'>) => void;
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;
  setActiveTask: (id: string | null) => void;

  // AI Coach Actions
  requestAIAnalysis: () => void;

  // Session Logging
  logCompletedSession: (durationMinutes: number, mode: string) => void;
  clearHistory: () => void;
}

export const useAppStore = create<EcosystemState>()(
  persist(
    (set, get) => ({
      username: 'codingrahul',
      displayName: 'Rahul Sharma',
      avatarUrl: '👨‍💻',
      country: 'India 🇮🇳',
      studyCategory: 'Engineering Student',
      currentGoal: 'Preparing for GATE Exam',
      streakDays: 14,
      dailyGoalPomodoros: 8,
      pomodorosCompletedToday: 4,
      weeklyFocusHours: 21.5,

      friends: [
        { id: 'f-1', name: 'Rahul Sharma', avatar: '👨‍💻', pomodorosToday: 6, isOnline: true },
        { id: 'f-2', name: 'Alex Miller', avatar: '👩‍🎨', pomodorosToday: 4, isOnline: true },
        { id: 'f-3', name: 'Sarah Khan', avatar: '📚', pomodorosToday: 8, isOnline: false },
      ],

      friendActivity: [
        { id: 'fa-1', friendName: 'Rahul Sharma', avatar: '👨‍💻', action: 'completed 🍅 6 Pomodoros in Coding Room', timestamp: '10m ago' },
        { id: 'fa-2', friendName: 'Alex Miller', avatar: '👩‍🎨', action: 'joined Creative Room', timestamp: '25m ago' },
        { id: 'fa-3', friendName: 'Sarah Khan', avatar: '📚', action: 'reached 30-Day Focus Streak', timestamp: '2h ago' },
      ],

      friendRequests: [
        { id: 'fr-1', senderUsername: 'alexdesigner', senderName: 'Alex Miller', avatar: '👩‍🎨', status: 'PENDING' },
      ],

      focusInvites: [
        { id: 'fi-1', senderName: 'Alex Miller', roomId: 'r-coding', status: 'PENDING' },
      ],

      theme: 'constructivism',
      setTheme: (theme) => set({ theme }),
      isCommandPaletteOpen: false,
      setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
      isFullscreen: false,
      setFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
      isIdleScreensaver: false,
      setIdleScreensaver: (idle) => set({ isIdleScreensaver: idle }),

      pomodoroState: 'FOCUS',
      cycleCount: 2,
      timeRemaining: 25 * 60,
      initialDuration: 25 * 60,
      isRunning: false,
      loopMode: false,
      autoStartBreaks: true,
      autoStartWork: false,
      completedSessions: 52,
      activePresetId: 'classic',
      activeTaskId: 't-1',

      activeRoomId: null,
      currentRoomName: null,
      roomMembers: [
        { id: 'rm-1', name: 'Rahul Sharma', avatar: '👨‍💻', status: 'FOCUSING', completedPomodoros: 4, deskNumber: 14 },
        { id: 'rm-2', name: 'Alex Miller', avatar: '👩‍🎨', status: 'FOCUSING', completedPomodoros: 3, deskNumber: 15 },
        { id: 'rm-3', name: 'Sarah Khan', avatar: '📚', status: 'BREAK', completedPomodoros: 6, deskNumber: 16 },
      ],
      roomMessages: [
        { id: 'msg-1', senderName: 'Rahul Sharma', content: 'Welcome to the Deep Work Library! Let’s crush this session 🍅', timestamp: '12:30' },
        { id: 'msg-2', senderName: 'Alex Miller', content: 'Focus music is on point today 🔥', timestamp: '12:32' },
      ],
      assignedDeskId: 14,
      isPrivatePresence: false,

      isCameraOn: false,
      isMicOn: false,
      blurBackground: true,

      alarmSound: 'bell',
      alarmVolume: 0.8,
      isMuted: false,
      selectedFocusSound: 'rain',
      selectedBreakSound: 'birds',
      ambientVolumes: {},

      aiRequestsUsedToday: 1,
      aiRecommendation: 'Complete your hardest GATE engineering task before 11 AM while cognitive energy is peak.',
      aiWeeklyReport: {
        summary: 'You accumulated 21.5 focus hours this week with an 89% completion rate.',
        strongestDay: 'Tuesday',
        focusScore: 94,
      },

      tasks: [
        {
          id: 't-1',
          title: 'Build Portfolio Website Framework',
          priority: 'HIGH',
          tag: 'Development',
          notes: 'Constructivist layout with kinetic typography',
          estimatedPomodoros: 5,
          completedPomodoros: 2,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ],

      focusHistory: [
        {
          id: 'h-1',
          timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
          durationMinutes: 25,
          mode: 'FOCUS',
          taskTitle: 'Build Portfolio Website Framework',
        },
      ],

      sendFriendRequest: (targetUsername) => {
        const newReq: FriendRequestItem = {
          id: `fr-${Date.now()}`,
          senderUsername: get().username,
          senderName: get().displayName,
          avatar: get().avatarUrl,
          status: 'PENDING',
        };
        set((s) => ({ friendRequests: [...s.friendRequests, newReq] }));
      },

      acceptFriendRequest: (requestId) => {
        const req = get().friendRequests.find((r) => r.id === requestId);
        if (!req) return;
        set((s) => ({
          friendRequests: s.friendRequests.map((r) => (r.id === requestId ? { ...r, status: 'ACCEPTED' } : r)),
          friends: [
            ...s.friends,
            { id: `f-${Date.now()}`, name: req.senderName, avatar: req.avatar, pomodorosToday: 0, isOnline: true },
          ],
        }));
      },

      declineFriendRequest: (requestId) => {
        set((s) => ({
          friendRequests: s.friendRequests.map((r) => (r.id === requestId ? { ...r, status: 'DECLINED' } : r)),
        }));
      },

      sendFocusInvite: (friendUsername) => {
        const newInvite: FocusInviteItem = {
          id: `fi-${Date.now()}`,
          senderName: get().displayName,
          roomId: 'r-coding',
          status: 'PENDING',
        };
        set((s) => ({ focusInvites: [...s.focusInvites, newInvite] }));
      },

      acceptFocusInvite: (inviteId) => {
        set((s) => ({
          focusInvites: s.focusInvites.map((i) => (i.id === inviteId ? { ...i, status: 'ACCEPTED' } : i)),
          activeRoomId: 'r-coding',
          currentRoomName: 'CODING ROOM',
        }));
      },

      declineFocusInvite: (inviteId) => {
        set((s) => ({
          focusInvites: s.focusInvites.map((i) => (i.id === inviteId ? { ...i, status: 'DECLINED' } : i)),
        }));
      },

      setPomodoroState: (pomodoroState) => set({ pomodoroState }),

      startTimer: () => {
        const state = get();
        audioManager.initContext();
        audioManager.playAmbience(state.selectedFocusSound, 'FOCUS');
        set({ isRunning: true, pomodoroState: state.pomodoroState === 'IDLE' ? 'FOCUS' : state.pomodoroState });
      },

      pauseTimer: () => {
        audioManager.pauseAmbience();
        set({ isRunning: false });
      },

      resetTimer: () => {
        const state = get();
        audioManager.stopAmbience();
        set({ timeRemaining: state.initialDuration, isRunning: false });
      },

      tickTimer: () => {
        const state = get();
        if (!state.isRunning) return;

        if (state.timeRemaining <= 1) {
          audioManager.fadeOutAmbience(800).then(() => {
            audioManager.playAlert(state.alarmSound);
          });

          const isFocusDone = state.pomodoroState === 'FOCUS';
          const newCompleted = isFocusDone ? state.completedSessions + 1 : state.completedSessions;
          const newTodayCount = isFocusDone ? state.pomodorosCompletedToday + 1 : state.pomodorosCompletedToday;

          let nextState: PomodoroState = 'SHORT_BREAK';
          let nextCycle = state.cycleCount;

          if (isFocusDone) {
            state.logCompletedSession(Math.round(state.initialDuration / 60), 'FOCUS');

            if (state.cycleCount >= 4) {
              nextState = 'LONG_BREAK';
              nextCycle = 1;
            } else {
              nextState = 'SHORT_BREAK';
              nextCycle = state.cycleCount + 1;
            }
          } else {
            nextState = 'FOCUS';
          }

          const preset = TIMER_PRESETS.find((p) => p.id === state.activePresetId);
          let nextDuration = 25 * 60;
          if (nextState === 'SHORT_BREAK') {
            nextDuration = (preset ? preset.breakMinutes : 5) * 60;
          } else if (nextState === 'LONG_BREAK') {
            nextDuration = 15 * 60;
          } else {
            nextDuration = (preset ? preset.workMinutes : 25) * 60;
          }

          const shouldAutoStart = isFocusDone ? state.autoStartBreaks : state.autoStartWork;

          if (shouldAutoStart) {
            const nextCategory = nextState === 'FOCUS' ? 'FOCUS' : 'BREAK';
            const nextSound = nextState === 'FOCUS' ? state.selectedFocusSound : state.selectedBreakSound;
            audioManager.playAmbience(nextSound, nextCategory);
          }

          set({
            pomodoroState: nextState,
            cycleCount: nextCycle,
            timeRemaining: nextDuration,
            initialDuration: nextDuration,
            completedSessions: newCompleted,
            pomodorosCompletedToday: newTodayCount,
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
          pomodoroState: 'FOCUS',
          timeRemaining: durationSec,
          initialDuration: durationSec,
          isRunning: false,
        });
      },

      setCustomDuration: (minutes) => {
        const durationSec = Math.max(1, Math.min(minutes * 60, 24 * 3600));
        set({
          activePresetId: 'custom',
          pomodoroState: 'FOCUS',
          timeRemaining: durationSec,
          initialDuration: durationSec,
          isRunning: false,
        });
      },

      skipSession: () => {
        const state = get();
        const nextMode = state.pomodoroState === 'FOCUS' ? 'SHORT_BREAK' : 'FOCUS';
        state.setPomodoroState(nextMode);
        const preset = TIMER_PRESETS.find((p) => p.id === state.activePresetId);
        const duration = (nextMode === 'FOCUS' ? (preset ? preset.workMinutes : 25) : 5) * 60;
        set({ timeRemaining: duration, initialDuration: duration, isRunning: false });
      },

      toggleLoopMode: () => set((s) => ({ loopMode: !s.loopMode })),
      toggleAutoStartBreaks: () => set((s) => ({ autoStartBreaks: !s.autoStartBreaks })),
      toggleAutoStartWork: () => set((s) => ({ autoStartWork: !s.autoStartWork })),

      setAlarmSound: (sound) => set({ alarmSound: sound }),
      toggleMute: () => {
        const newMute = !get().isMuted;
        audioManager.setMute(newMute);
        set({ isMuted: newMute });
      },

      setAmbientVolume: (soundId, volume) => {
        audioManager.setVolume(volume);
        set({ alarmVolume: volume });
      },

      joinRoom: (roomId, roomName) =>
        set({
          activeRoomId: roomId,
          currentRoomName: roomName,
        }),

      leaveRoom: () => set({ activeRoomId: null, currentRoomName: null }),

      sendRoomMessage: (content) => {
        const newMsg: RoomMessage = {
          id: `msg-${Date.now()}`,
          senderName: get().displayName,
          content,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        set((s) => ({ roomMessages: [...s.roomMessages, newMsg] }));
      },

      assignDesk: (deskId) => set({ assignedDeskId: deskId }),
      togglePrivatePresence: () => set((s) => ({ isPrivatePresence: !s.isPrivatePresence })),
      toggleCamera: () => set((s) => ({ isCameraOn: !s.isCameraOn })),
      toggleMic: () => set((s) => ({ isMicOn: !s.isMicOn })),

      addTask: (taskData) => {
        const newTask: TaskItem = {
          ...taskData,
          id: `t-${Date.now()}`,
          completedPomodoros: 0,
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

      requestAIAnalysis: () => {
        const state = get();
        if (state.aiRequestsUsedToday >= 5) return;
        const recommendations = [
          'Complete your hardest GATE engineering task before 11 AM while cognitive energy is peak.',
          'Your focus intensity drops after 3 consecutive sessions. Take a 15-minute long break.',
          'Tuesday is your highest productivity day. Schedule deep work milestones for Tuesdays.',
          'Switch to Deep Work preset (50/10) for your next programming cycle to achieve ultradian flow.',
        ];
        const nextRec = recommendations[state.aiRequestsUsedToday % recommendations.length];
        set({
          aiRequestsUsedToday: state.aiRequestsUsedToday + 1,
          aiRecommendation: nextRec,
        });
      },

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
      name: 'chronoform-social-ecosystem-storage',
      partialize: (state) => ({
        username: state.username,
        displayName: state.displayName,
        country: state.country,
        studyCategory: state.studyCategory,
        currentGoal: state.currentGoal,
        theme: state.theme,
        completedSessions: state.completedSessions,
        streakDays: state.streakDays,
        pomodorosCompletedToday: state.pomodorosCompletedToday,
        friends: state.friends,
        friendRequests: state.friendRequests,
        focusInvites: state.focusInvites,
        tasks: state.tasks,
        focusHistory: state.focusHistory,
      }),
    }
  )
);
