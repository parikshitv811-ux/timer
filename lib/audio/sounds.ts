import { AudioTrack } from './audioTypes';

// Catalog of High-Quality Focus, Break and Alert Sounds
export const TIMER_ALERTS: AudioTrack[] = [
  {
    id: 'bell',
    name: 'Classic Pomodoro Bell',
    category: 'ALERT',
    src: '/audio/alerts/bell.mp3',
    duration: '2s',
  },
  {
    id: 'bowl',
    name: 'Meditation Bowl',
    category: 'ALERT',
    src: '/audio/alerts/bowl.mp3',
    duration: '3s',
  },
  {
    id: 'digital',
    name: 'Soft Digital Notification',
    category: 'ALERT',
    src: '/audio/alerts/digital.mp3',
    duration: '1s',
  },
  {
    id: 'click',
    name: 'Wooden Click',
    category: 'ALERT',
    src: '/audio/alerts/click.mp3',
    duration: '0.5s',
  },
  {
    id: 'beep',
    name: 'Retro Mechanical Beep',
    category: 'ALERT',
    src: '/audio/alerts/beep.mp3',
    duration: '1s',
  },
];

export const FOCUS_AMBIENCE: AudioTrack[] = [
  {
    id: 'rain',
    name: 'Gentle Rainfall',
    category: 'FOCUS',
    src: '/audio/focus/rain.mp3',
    loop: true,
  },
  {
    id: 'cafe',
    name: 'Retro Cafe Chatter',
    category: 'FOCUS',
    src: '/audio/focus/cafe.mp3',
    loop: true,
  },
  {
    id: 'library',
    name: 'Quiet Library',
    category: 'FOCUS',
    src: '/audio/focus/library.mp3',
    loop: true,
  },
  {
    id: 'fireplace',
    name: 'Cozy Fireplace',
    category: 'FOCUS',
    src: '/audio/focus/fireplace.mp3',
    loop: true,
  },
  {
    id: 'forest',
    name: 'Deep Forest',
    category: 'FOCUS',
    src: '/audio/focus/forest.mp3',
    loop: true,
  },
  {
    id: 'white',
    name: 'White Noise',
    category: 'FOCUS',
    src: '/audio/focus/white.mp3',
    loop: true,
  },
  {
    id: 'brown',
    name: 'Brown Noise',
    category: 'FOCUS',
    src: '/audio/focus/brown.mp3',
    loop: true,
  },
];

export const BREAK_AMBIENCE: AudioTrack[] = [
  {
    id: 'birds',
    name: 'Morning Birds',
    category: 'BREAK',
    src: '/audio/break/birds.mp3',
    loop: true,
  },
  {
    id: 'nature',
    name: 'Calm Nature Stream',
    category: 'BREAK',
    src: '/audio/break/nature.mp3',
    loop: true,
  },
  {
    id: 'calm',
    name: 'Calm Ambient Music',
    category: 'BREAK',
    src: '/audio/break/calm.mp3',
    loop: true,
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    category: 'BREAK',
    src: '/audio/break/ocean.mp3',
    loop: true,
  },
  {
    id: 'wind',
    name: 'Gentle Mountain Wind',
    category: 'BREAK',
    src: '/audio/break/wind.mp3',
    loop: true,
  },
];
