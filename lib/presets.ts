export interface TimerModePreset {
  id: string;
  name: string;
  category: string;
  workMinutes: number;
  breakMinutes: number;
  description: string;
  iconName: string;
}

export const TIMER_PRESETS: TimerModePreset[] = [
  {
    id: 'classic',
    name: 'Classic Pomodoro',
    category: 'Standard',
    workMinutes: 25,
    breakMinutes: 5,
    description: '25 min focus / 5 min break standard interval',
    iconName: 'Timer',
  },
  {
    id: 'deepwork',
    name: 'Deep Work',
    category: 'Focus',
    workMinutes: 50,
    breakMinutes: 10,
    description: '50 min uninterrupted concentration / 10 min break',
    iconName: 'Zap',
  },
  {
    id: 'study',
    name: 'Study Session',
    category: 'Learning',
    workMinutes: 40,
    breakMinutes: 10,
    description: '40 min intense retention / 10 min break',
    iconName: 'BookOpen',
  },
  {
    id: 'flow',
    name: 'Ultra Flow State',
    category: 'Focus',
    workMinutes: 90,
    breakMinutes: 20,
    description: '90 min deep ultradian rhythm / 20 min recovery',
    iconName: 'Activity',
  },
  {
    id: 'sprint',
    name: 'Rapid Sprint',
    category: 'Agile',
    workMinutes: 30,
    breakMinutes: 5,
    description: '30 min high-velocity task execution',
    iconName: 'Flame',
  },
  {
    id: 'writing',
    name: 'Creative Writing',
    category: 'Creative',
    workMinutes: 60,
    breakMinutes: 15,
    description: '60 min continuous draft creation / 15 min break',
    iconName: 'PenTool',
  },
  {
    id: 'reading',
    name: 'Literature Reading',
    category: 'Learning',
    workMinutes: 45,
    breakMinutes: 10,
    description: '45 min focused reading and comprehension',
    iconName: 'Book',
  },
  {
    id: 'coding',
    name: 'Software Engineering',
    category: 'Development',
    workMinutes: 50,
    breakMinutes: 10,
    description: '50 min bug-free coding sprint / 10 min rest',
    iconName: 'Code',
  },
  {
    id: 'gym',
    name: 'Gym & Interval',
    category: 'Fitness',
    workMinutes: 20,
    breakMinutes: 5,
    description: '20 min intense interval set / 5 min recovery',
    iconName: 'Dumbbell',
  },
  {
    id: 'meditation',
    name: 'Mindful Meditation',
    category: 'Wellness',
    workMinutes: 15,
    breakMinutes: 3,
    description: '15 min stillness and breathing',
    iconName: 'Smile',
  },
];

export const QUICK_MINUTE_PRESETS = [15, 20, 25, 30, 40, 45, 50, 60, 90, 120];
