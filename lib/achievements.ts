export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  requirementType: 'sessions' | 'hours' | 'streak' | 'tasks';
  requirementValue: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_session',
    title: 'First Ignition',
    description: 'Completed your first focus session on ChronoForm',
    iconName: 'Flame',
    requirementType: 'sessions',
    requirementValue: 1,
  },
  {
    id: 'sessions_10',
    title: 'Constructivist Cadence',
    description: 'Completed 10 focus sessions',
    iconName: 'Shield',
    requirementType: 'sessions',
    requirementValue: 10,
  },
  {
    id: 'sessions_100',
    title: 'Centurion of Focus',
    description: 'Completed 100 focus sessions',
    iconName: 'Award',
    requirementType: 'sessions',
    requirementValue: 100,
  },
  {
    id: 'sessions_500',
    title: 'Industrial Dynamo',
    description: 'Completed 500 focus sessions',
    iconName: 'Cpu',
    requirementType: 'sessions',
    requirementValue: 500,
  },
  {
    id: 'hours_100',
    title: '100 Hour Vanguard',
    description: 'Accumulated 100 total hours of deep work',
    iconName: 'Clock',
    requirementType: 'hours',
    requirementValue: 100,
  },
  {
    id: 'hours_1000',
    title: 'Grand Architect of Time',
    description: 'Accumulated 1,000 total hours of focus',
    iconName: 'Crown',
    requirementType: 'hours',
    requirementValue: 1000,
  },
  {
    id: 'streak_7',
    title: '7-Day Kinetic Streak',
    description: 'Maintained a daily focus streak for 7 consecutive days',
    iconName: 'Zap',
    requirementType: 'streak',
    requirementValue: 7,
  },
  {
    id: 'streak_30',
    title: '30-Day Momentum',
    description: 'Maintained a daily focus streak for 30 consecutive days',
    iconName: 'Compass',
    requirementType: 'streak',
    requirementValue: 30,
  },
  {
    id: 'tasks_10',
    title: 'Task Executioner',
    description: 'Completed 10 tasks linked to focus cycles',
    iconName: 'CheckCircle2',
    requirementType: 'tasks',
    requirementValue: 10,
  },
];
